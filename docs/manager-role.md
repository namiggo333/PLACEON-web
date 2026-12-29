# 직원용 총괄매니저(manager) 역할 — 2026-12-29

기남 님이 승인한 `② ‘총괄매니저’ 역할 새로 만들기 (계좌/삭제/권한변경은 대표님만)` 구현 안내.

- 마이그레이션: `supabase/migrations/009_manager_role.sql`
- 대표님(`admin`)은 기존 `public.admins` 그대로, 직원용 총괄매니저(`manager`)는 신설 `public.managers` 테이블(이메일 명단 + `active`)로 판별합니다.

## 권한표

| 기능 | admin (대표님) | manager (총괄매니저) | host | guest |
| --- | :---: | :---: | :---: | :---: |
| 모든 공간 조회 · 상세(상세주소/출입안내) 조회 | ✅ | ✅ | 내 공간만 | 공개 공간만 |
| 공간 등록 대행 (사장님 명의로 등록) | ✅ | ✅ | 내 공간 | ❌ |
| 공간 일반 정보 수정 (제목·설명·가격·옵션·사진·할인·공개/비공개·광고/특가 토글) | ✅ | ✅ | 내 공간 | ❌ |
| 공간 상세주소·출입 안내 저장 | ✅ | ✅ | 내 공간 | ❌ |
| 일정 차단·해제 (`/api/host/blocks`) | ✅ | ✅ (모든 공간) | 내 공간 | ❌ |
| 모든 예약 조회 · 상태 처리(입금 확인/확정/거절/취소/대기) · 환불 상태 처리 | ✅ | ✅ | 내 공간 예약 | 내 예약 취소만 |
| 회원(프로필) 목록 조회 | ✅ | ✅ | ❌ | ❌ |
| 공간 승인·반려 (`approval_status`, 계좌 승인 포함) `/api/admin/spaces/approval` | ✅ | ❌ 403 | ❌ | ❌ |
| 입금 계좌 변경 (`space_accounts` INSERT/UPDATE/DELETE) | ✅ | ❌ (RLS 차단 · UI 숨김) | 내 공간 | ❌ |
| 입금 계좌 조회 | ✅ | ✅ (읽기 전용 · 입금 확인 보조) | 내 공간 | ❌ |
| 공간 삭제 (`spaces` DELETE) | ✅ | ❌ (RLS 정책 없음 · UI 숨김) | 내 공간 | ❌ |
| 관리자·매니저 권한 부여/변경/삭제 (`admins`, `managers`) | ✅ | ❌ 403 | ❌ | ❌ |
| Item 상품 등록·수정·삭제 (`/api/admin/items`) | ✅ | ❌ 403 (탭 숨김) | ❌ | ❌ |
| Item 수요조사·문의 확인 · 처리 상태/메모 저장 (PATCH) | ✅ | ✅ | ❌ | ❌ |
| Item 수요조사·문의 삭제 (DELETE) | ✅ | ❌ 403 | ❌ | ❌ |
| `/admin` · `/host` (대행 관리) · Item 메뉴 접근 | ✅ | ✅ | `/host`만 | ❌ |

### 이중 방어

1. **서버/API** — `src/lib/server-admin.ts`
   - `requireAdminClient` : 대표님만. 승인/반려, Item 상품 CRUD, 수요조사 삭제, 매니저 관리 API.
   - `requireStaffClient` : 대표님 + 매니저. 수요조사 PATCH.
   - `/api/bookings/status` · `/api/host/blocks` 는 `managers.active=true` 까지 서버에서 확인.
   - `/api/admin/managers` (신규) : 대표님 전용 — 매니저 추가·활성/비활성.
2. **RLS (009)** — 매니저에게 허용한 정책만 추가: `spaces` select/insert/update, `space_accounts` select 만, `bookings` select, `booking_events` select, `profiles` select, `spaces_private` select/insert/update, `space_ical_tokens` select/insert/update, `item_waitlist` select/update, `item_products` select. **DELETE 정책은 추가하지 않음.** 기존 `spaces_guard_approval` 트리거가 non-admin 에게 `approval_status` 변경을 그대로 막는다.
   - `managers` 테이블은 `admins` 와 같이 anon/authenticated 권한 없음(service_role 전용).
   - `public.is_active_manager()` (security definer, JWT email 기준, `active=true` 만)로 판별.
3. **UI** — 매니저에게는 승인/반려·삭제·계좌 입력·Item 상품 관리·매니저 관리 탭을 숨기거나 비활성 표시하고 안내 문구를 붙임. `/host` 에서는 사장님 선택(대행 등록)과 계좌 입력 숨김.

### 매니저 등록·해제 방법

1. 직원이 `https://igotjeogot.com/auth` 에서 일반 회원가입(이메일+비밀번호)으로 계정을 먼저 만든다.
2. 대표님 계정으로 `/admin → 매니저 관리` 탭에서 그 이메일 + 이름·메모로 **매니저 추가**.
3. 그 이메일로 로그인하면 헤더에 `운영 관리` 링크가 보이고 `/admin`·`/host` 운영 화면을 쓸 수 있다.
4. 직원이 나가면 같은 탭에서 **비활성화** — 로그인 상태와 무관하게 다음 요청부터 즉시 차단(RLS·API 모두 `active=true` 만 인정). 다시 들어오면 **다시 활성화**.

## 운영 DB 적용·확인

> 2026-12-29 시점: 이 작업 환경의 Supabase Management API 토큰(`sbp_…`, 11-20 발급분)은 `401 Invalid access token` 으로 만료됐고, 대시보드 로그인은 hCaptcha에서 막혀 **아직 운영 DB에 적용되지 않았습니다.** 아래 SQL Editor 에서 적용이 필요합니다.

1. Supabase 대시보드 → 프로젝트 `umgnemdmrlhlrhcnbxlq` → **SQL Editor** → New query.
2. `supabase/migrations/009_manager_role.sql` 전체를 붙여넣고 Run. (idempotent — `create ... if not exists`, `drop policy if exists`, `create or replace function`)
3. 확인용 SQL:

```sql
-- 테이블·함수
select table_name from information_schema.tables where table_schema = 'public' and table_name = 'managers';
select proname, pg_get_function_identity_arguments(oid) from pg_proc
 where pronamespace = 'public'::regnamespace and proname in ('is_active_manager', 'is_admin');

-- 매니저 정책
select polname, polrelid::regclass as tbl, polcmd
  from pg_policy where polname like '%manager%' order by 2, 1;

-- 기존 데이터 무손상 확인
select (select count(*) from profiles) profiles, (select count(*) from admins) admins,
       (select count(*) from spaces) spaces, (select count(*) from bookings) bookings,
       (select count(*) from space_accounts) accounts;
```

4. (선택) 먼저 dry-run 하려면 SQL Editor 에서 스크립트를 `begin;` … `rollback;` 으로 감싸 실행하면 저장 없이 문법·오류를 확인할 수 있다.

### 적용 전 코드 배포 시 동작
- `is_active_manager` RPC 가 없으면 클라이언트는 `null`(일반 사용자)로 처리 → 매니저 기능만 안 열릴 뿐 기존 고객·사장님·대표님 동작은 그대로.
- `/admin → 매니저 관리` 탭은 목록/등록 시 500 안내("009 마이그레이션 적용 여부를 확인해 주세요")만 보여준다.
