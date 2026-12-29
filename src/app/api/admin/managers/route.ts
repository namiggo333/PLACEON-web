import { NextResponse } from "next/server";
import { apiFail, isUuid, requireAdminClient } from "@/lib/server-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ManagerBody {
  action?: "create" | "setActive" | "update";
  id?: string;
  email?: string;
  label?: string;
  active?: boolean;
}

function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function normalizeLabel(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, 60) : "";
}

/**
 * 대표님(총괄 관리자) 전용 — 직원용 총괄매니저(managers) 관리 API.
 * - GET  : 매니저 전체 목록
 * - POST : action=create(등록) | setActive(활성/비활성) | update(메모 수정)
 * 매니저 본인·다른 직원은 호출할 수 없다(admins 테이블 기준, service_role).
 */
export async function GET(request: Request) {
  const guard = await requireAdminClient(request);
  if ("response" in guard) return guard.response;

  const { data, error } = await guard.client
    .from("managers")
    .select("id, email, label, active, created_at, created_by, deactivated_at")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[api/admin/managers] 목록 실패", error);
    return apiFail("매니저 목록을 불러오지 못했어요. (009 마이그레이션 적용 여부를 확인해 주세요.)", 500);
  }
  return NextResponse.json({ managers: data ?? [] });
}

export async function POST(request: Request) {
  const guard = await requireAdminClient(request);
  if ("response" in guard) return guard.response;

  let body: ManagerBody;
  try {
    body = (await request.json()) as ManagerBody;
  } catch {
    return apiFail("요청을 읽지 못했어요.");
  }

  const action = body.action ?? "create";

  if (action === "create") {
    const email = normalizeEmail(body.email);
    const label = normalizeLabel(body.label);
    if (!email) return apiFail("매니저 이메일을 입력해 주세요.");
    if (!EMAIL_RE.test(email) || email.length > 120) return apiFail("이메일 형식을 다시 확인해 주세요.");

    const { data: adminRow } = await guard.client
      .from("admins")
      .select("email")
      .ilike("email", email)
      .maybeSingle();
    if (adminRow) return apiFail("이미 대표님(총괄 관리자) 계정이에요. 매니저로 따로 등록하지 않아도 돼요.");

    const { data: existing, error: findError } = await guard.client
      .from("managers")
      .select("id, active")
      .ilike("email", email)
      .maybeSingle();
    if (findError) {
      console.error("[api/admin/managers] 조회 실패", findError);
      return apiFail("매니저 정보를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.", 500);
    }

    if (existing) {
      // 이미 있는 이메일이면 다시 활성화하고 메모를 갱신한다.
      const patch: Record<string, unknown> = { active: true, deactivated_at: null };
      if (label) patch.label = label;
      const { data, error } = await guard.client
        .from("managers")
        .update(patch)
        .eq("id", existing.id)
        .select("id, email, label, active, created_at, created_by, deactivated_at")
        .single();
      if (error) {
        console.error("[api/admin/managers] 재활성화 실패", error);
        return apiFail("매니저를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.", 500);
      }
      return NextResponse.json({ manager: data, reactivated: true });
    }

    const { data, error } = await guard.client
      .from("managers")
      .insert({ email, label, active: true, created_by: guard.email })
      .select("id, email, label, active, created_at, created_by, deactivated_at")
      .single();
    if (error) {
      console.error("[api/admin/managers] 등록 실패", error);
      return apiFail("매니저를 등록하지 못했어요. 잠시 후 다시 시도해 주세요.", 500);
    }
    return NextResponse.json({ manager: data }, { status: 201 });
  }

  if (action === "setActive") {
    const id = (body.id ?? "").trim();
    if (!isUuid(id)) return apiFail("매니저를 다시 확인해 주세요.");
    if (typeof body.active !== "boolean") return apiFail("활성 상태를 다시 확인해 주세요.");

    const { data, error } = await guard.client
      .from("managers")
      .update({ active: body.active, deactivated_at: body.active ? null : new Date().toISOString() })
      .eq("id", id)
      .select("id, email, label, active, created_at, created_by, deactivated_at")
      .maybeSingle();
    if (error) {
      console.error("[api/admin/managers] 활성 상태 변경 실패", error);
      return apiFail("매니저 상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.", 500);
    }
    if (!data) return apiFail("매니저를 찾지 못했어요.", 404);
    return NextResponse.json({ manager: data });
  }

  if (action === "update") {
    const id = (body.id ?? "").trim();
    if (!isUuid(id)) return apiFail("매니저를 다시 확인해 주세요.");
    const label = normalizeLabel(body.label);
    const { data, error } = await guard.client
      .from("managers")
      .update({ label })
      .eq("id", id)
      .select("id, email, label, active, created_at, created_by, deactivated_at")
      .maybeSingle();
    if (error) {
      console.error("[api/admin/managers] 메모 수정 실패", error);
      return apiFail("매니저 메모를 저장하지 못했어요.", 500);
    }
    if (!data) return apiFail("매니저를 찾지 못했어요.", 404);
    return NextResponse.json({ manager: data });
  }

  return apiFail("알 수 없는 요청이에요.");
}
