import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

/**
 * 서버 API 공통 권한 확인.
 *
 * 클라이언트가 보낸 Bearer 토큰을 `auth.getUser` 로 검증하고,
 * `admins`(대표님 전용) / `managers`(직원용 총괄매니저, active=true) 테이블을
 * service_role 로 다시 확인한다. 통과하면 service_role 클라이언트를 돌려주고,
 * 아니면 그대로 돌려줄 응답을 준다.
 *
 * - admin   : 모든 권한 (기존 그대로)
 * - manager : 운영 업무만. 입금 계좌 변경·공간 승인·공간 삭제·권한 변경은 불가
 */
export type StaffRole = "admin" | "manager";

export type AdminGuard = { client: SupabaseClient; email: string; userId: string; role: "admin" } | { response: NextResponse };

export type StaffGuard = { client: SupabaseClient; email: string; userId: string; role: StaffRole } | { response: NextResponse };

export function apiFail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

interface AuthContext {
  client: SupabaseClient;
  email: string;
  userId: string;
}

async function authenticateRequest(
  request: Request
): Promise<AuthContext | { response: NextResponse }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) {
    return { response: apiFail("지금은 처리할 수 없어요. 잠시 후 다시 시도해 주세요.", 503) };
  }

  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.toLowerCase().startsWith("bearer ") ? authorization.slice(7).trim() : "";
  if (!token) return { response: apiFail("로그인이 필요해요.", 401) };

  const authClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: userData, error: userError } = await authClient.auth.getUser(token);
  const user = userData?.user;
  if (userError || !user) return { response: apiFail("로그인이 끝났어요. 다시 로그인해 주세요.", 401) };

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const email = (user.email ?? "").trim().toLowerCase();
  if (!email) return { response: apiFail("이 계정은 권한 확인을 할 수 없어요.", 403) };

  return { client: admin, email, userId: user.id };
}

/** 이메일이 대표님(admins)인지, 직원용 총괄매니저(managers, active)인지 판별한다. */
export async function resolveStaffRole(
  admin: SupabaseClient,
  email: string
): Promise<StaffRole | null> {
  const normalized = (email ?? "").trim().toLowerCase();
  if (!normalized) return null;

  const { data: adminRow } = await admin
    .from("admins")
    .select("email")
    .ilike("email", normalized)
    .maybeSingle();
  if (adminRow) return "admin";

  const { data: managerRow } = await admin
    .from("managers")
    .select("email, active")
    .ilike("email", normalized)
    .maybeSingle();
  if (managerRow && managerRow.active === true) return "manager";
  return null;
}

/** 대표님(admin) 전용 — 계좌 승인·공간 삭제·권한 변경 등 */
export async function requireAdminClient(request: Request): Promise<AdminGuard> {
  const auth = await authenticateRequest(request);
  if ("response" in auth) return auth;

  const role = await resolveStaffRole(auth.client, auth.email);
  if (role !== "admin") {
    return { response: apiFail("이 작업은 대표님(총괄 관리자)만 처리할 수 있어요.", 403) };
  }
  return { client: auth.client, email: auth.email, userId: auth.userId, role: "admin" };
}

/**
 * 운영 직원(대표님 + 총괄매니저) 공통 — 공간·예약·문의 운영 업무.
 * allow 로 허용 범위를 좁힐 수 있다 (기본값: admin, manager 모두).
 */
export async function requireStaffClient(
  request: Request,
  options: { allow?: StaffRole[] } = {}
): Promise<StaffGuard> {
  const allow = options.allow ?? ["admin", "manager"];
  const auth = await authenticateRequest(request);
  if ("response" in auth) return auth;

  const role = await resolveStaffRole(auth.client, auth.email);
  if (!role || !allow.includes(role)) {
    return { response: apiFail("총괄 관리자 또는 총괄매니저만 처리할 수 있어요.", 403) };
  }
  return { client: auth.client, email: auth.email, userId: auth.userId, role };
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
