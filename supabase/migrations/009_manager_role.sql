-- ============================================================
-- 009_manager_role.sql
-- 이곳저곳 직원용 '총괄매니저(manager)' 역할 신설
--
--  - admin (대표님 전용, public.admins) : 기존 그대로 모든 권한 유지
--  - manager (직원용, public.managers)  : 신설 — 운영 업무만 허용
--      · 모든 공간 조회 · 공간 등록 대행 · 일반 정보 수정
--      · 모든 예약 조회 · 예약 상태 처리 / 입금 확인 보조
--      · 회원·공간 상세정보 조회, Item 수요조사 확인·처리 메모
--    대표님 전용(매니저 차단):
--      · 입금 계좌 변경 (space_accounts INSERT/UPDATE/DELETE)
--      · 공간 승인/반려 (approval_status — 계좌 승인 포함, spaces_guard_approval 트리거가 보존)
--      · 공간 삭제 (spaces DELETE 정책 없음)
--      · 관리자·매니저 권한 변경 (admins / managers 테이블은 service_role 전용)
--
--  기존 RLS·트리거(001~008)는 건드리지 않고 정책만 추가한다.
--  여러 번 실행해도 안전하도록(idempotent) 작성했습니다.
-- ============================================================

-- ------------------------------------------------------------
-- 1. managers 테이블 (직원용 총괄매니저 명단)
--    - admins 와 같은 방식: anon/authenticated 직접 접근 권한 없음(service_role 만).
--    - 판별은 public.is_active_manager() (security definer) 로만 한다.
-- ------------------------------------------------------------
create table if not exists public.managers (
  id             uuid primary key default gen_random_uuid(),
  email          text not null,
  label          text not null default '',
  active         boolean not null default true,
  created_at     timestamptz not null default now(),
  created_by     text not null default '',
  updated_at     timestamptz not null default now(),
  deactivated_at timestamptz
);

create unique index if not exists managers_email_lower_key
  on public.managers (lower(email));
create index if not exists managers_active_idx
  on public.managers (active);

comment on table public.managers is
  '이곳저곳 직원용 총괄매니저 명단. is_active_manager() 로만 참조하며 anon/authenticated 직접 접근은 막혀 있습니다. active=false 이면 즉시 권한이 사라집니다.';
comment on column public.managers.email is '매니저 로그인 이메일 (소문자 비교)';
comment on column public.managers.label is '이름·메모 (예: 김직원 / 예약 담당)';
comment on column public.managers.active is 'true 면 총괄매니저 권한 활성. false 로 바꾸면 로그인 상태여도 즉시 차단';
comment on column public.managers.created_by is '등록한 대표님(관리자) 이메일';
comment on column public.managers.deactivated_at is '비활성화한 시각 (다시 활성화하면 null)';

alter table public.managers enable row level security;
revoke all on table public.managers from anon, authenticated;

-- updated_at 자동 갱신
create or replace function public.managers_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists managers_touch on public.managers;
create trigger managers_touch
  before update on public.managers
  for each row execute function public.managers_touch_updated_at();

-- ------------------------------------------------------------
-- 2. 권한 판별 헬퍼
-- ------------------------------------------------------------
create or replace function public.is_active_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
      from public.managers m
     where coalesce(auth.jwt() ->> 'email', '') <> ''
       and lower(m.email) = lower(auth.jwt() ->> 'email')
       and m.active = true
  );
$$;

comment on function public.is_active_manager() is
  '현재 로그인한 사용자가 active=true 인 총괄매니저인지 판별한다(JWT email 기준). 관리자(admins)는 별도 public.is_admin() 로 판별한다.';

revoke all on function public.is_active_manager() from public;
grant execute on function public.is_active_manager() to anon, authenticated, service_role;

-- ------------------------------------------------------------
-- 3. 총괄매니저 허용 RLS 정책 (추가만 한다 — 기존 정책 유지)
--    ※ DELETE 정책은 어디에도 추가하지 않는다(계좌·공간·권한 삭제 불가).
-- ------------------------------------------------------------

-- 3-1. 공간: 전체 조회 · 등록 대행(host_id 지정) · 일반 정보 수정
drop policy if exists "spaces_select_manager" on public.spaces;
create policy "spaces_select_manager"
  on public.spaces for select
  to authenticated
  using (public.is_active_manager());

drop policy if exists "spaces_insert_manager" on public.spaces;
create policy "spaces_insert_manager"
  on public.spaces for insert
  to authenticated
  with check (public.is_active_manager());

drop policy if exists "spaces_update_manager" on public.spaces;
create policy "spaces_update_manager"
  on public.spaces for update
  to authenticated
  using (public.is_active_manager())
  with check (public.is_active_manager());
-- 참고: approval_status 는 기존 spaces_guard_approval 트리거가 non-admin 에게는
--       UPDATE/INSERT 시 강제로 보존하므로 매니저가 승인 상태를 바꿀 수 없다.

-- 3-2. 입금 계좌: 조회만 허용 (입금 확인 보조용). 변경·삭제 정책 없음.
drop policy if exists "space_accounts_select_manager" on public.space_accounts;
create policy "space_accounts_select_manager"
  on public.space_accounts for select
  to authenticated
  using (public.is_active_manager());

-- 3-3. 예약: 전체 조회 (상태 변경은 서버 API 가 service_role 로 처리)
drop policy if exists "bookings_select_manager" on public.bookings;
create policy "bookings_select_manager"
  on public.bookings for select
  to authenticated
  using (public.is_active_manager());

-- 3-4. 예약 변경 이력 조회
drop policy if exists "booking_events_select_manager" on public.booking_events;
create policy "booking_events_select_manager"
  on public.booking_events for select
  to authenticated
  using (public.is_active_manager());

-- 3-5. 회원(프로필) 조회 — 공간 등록 대행·회원 확인용
drop policy if exists "profiles_select_manager" on public.profiles;
create policy "profiles_select_manager"
  on public.profiles for select
  to authenticated
  using (public.is_active_manager());

-- 3-6. 공간 상세주소·출입 안내: 조회 · 등록 · 수정 (삭제는 제외)
drop policy if exists "spaces_private_select_manager" on public.spaces_private;
create policy "spaces_private_select_manager"
  on public.spaces_private for select
  to authenticated
  using (public.is_active_manager());

drop policy if exists "spaces_private_insert_manager" on public.spaces_private;
create policy "spaces_private_insert_manager"
  on public.spaces_private for insert
  to authenticated
  with check (public.is_active_manager());

drop policy if exists "spaces_private_update_manager" on public.spaces_private;
create policy "spaces_private_update_manager"
  on public.spaces_private for update
  to authenticated
  using (public.is_active_manager())
  with check (public.is_active_manager());

-- 3-7. iCal 구독 토큰: 조회 · 발급 · 갱신 (일정 관리 대행)
drop policy if exists "space_ical_tokens_select_manager" on public.space_ical_tokens;
create policy "space_ical_tokens_select_manager"
  on public.space_ical_tokens for select
  to authenticated
  using (public.is_active_manager());

drop policy if exists "space_ical_tokens_insert_manager" on public.space_ical_tokens;
create policy "space_ical_tokens_insert_manager"
  on public.space_ical_tokens for insert
  to authenticated
  with check (public.is_active_manager());

drop policy if exists "space_ical_tokens_update_manager" on public.space_ical_tokens;
create policy "space_ical_tokens_update_manager"
  on public.space_ical_tokens for update
  to authenticated
  using (public.is_active_manager())
  with check (public.is_active_manager());

-- 3-8. Item 수요조사·문의: 조회 · 처리 상태/메모 수정 (삭제 정책 없음)
drop policy if exists "item_waitlist_select_manager" on public.item_waitlist;
create policy "item_waitlist_select_manager"
  on public.item_waitlist for select
  to authenticated
  using (public.is_active_manager());

drop policy if exists "item_waitlist_update_manager" on public.item_waitlist;
create policy "item_waitlist_update_manager"
  on public.item_waitlist for update
  to authenticated
  using (public.is_active_manager())
  with check (public.is_active_manager());

-- 3-9. Item 상품: 숨김 상품까지 조회 (등록·수정·삭제는 서버 API 의 대표님 전용 검증)
drop policy if exists "item_products_select_manager" on public.item_products;
create policy "item_products_select_manager"
  on public.item_products for select
  to authenticated
  using (public.is_active_manager());
