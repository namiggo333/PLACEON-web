/**
 * 이곳저곳 총괄 관리자(/admin) 접근 권한
 *
 * - 관리자는 이 목록의 이메일로 로그인한 계정만 인식합니다.
 * - 화면 접근 제한은 편의를 위한 1차 확인이고, 실제 데이터 접근은
 *   Supabase RLS(`public.is_admin()`)가 서버에서 다시 막습니다.
 *   (supabase/schema.sql 의 "6. 총괄 관리자" 참고)
 */
export const ADMIN_EMAILS = ["namiggo333@gmail.com"] as const;

export const ADMIN_PRIMARY_EMAIL = ADMIN_EMAILS[0];

export function isAdminEmail(email?: string | null): boolean {
  const normalized = (email ?? "").trim().toLowerCase();
  if (!normalized) return false;
  return ADMIN_EMAILS.some((admin) => admin === normalized);
}

/**
 * 초기 세팅·사진 테스트 때 만든 계정을 구분하는 표시.
 * — 실제 회원과 섞여 보이지 않게 /admin 회원 목록에 '테스트' 라벨을 붙인다.
 *   (계정 자체를 지우는 일은 하지 않는다. 정리는 기남 님이 확인 후 직접.)
 */
export function isTestAccount(email?: string | null): boolean {
  const normalized = (email ?? "").trim().toLowerCase();
  if (!normalized) return false;
  return (
    /^phototest@/.test(normalized) ||
    /^guest@placeon\.kr$/.test(normalized) ||
    /^host@placeon\.kr$/.test(normalized) ||
    /^hello@placeon\.kr$/.test(normalized)
  );
}
