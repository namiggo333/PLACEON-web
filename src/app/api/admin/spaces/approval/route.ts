import { NextResponse } from "next/server";
import { apiFail, isUuid, requireAdminClient } from "@/lib/server-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ApprovalRequestBody {
  spaceId?: string;
  status?: string;
  reason?: string;
}

/**
 * 대표님(총괄 관리자) 전용 — 공간 승인/반려.
 * 공간 승인은 입금 계좌 승인(계좌가 바뀌면 pending_review 로 되돌아감)을 함께 처리하므로
 * 직원용 총괄매니저(manager)는 호출할 수 없다(403).
 * 관리자 여부는 서버에서 admins 테이블로 다시 확인한다.
 */
export async function POST(request: Request) {
  const guard = await requireAdminClient(request);
  if ("response" in guard) return guard.response;

  let body: ApprovalRequestBody;
  try {
    body = (await request.json()) as ApprovalRequestBody;
  } catch {
    return apiFail("요청을 읽지 못했어요.");
  }

  const spaceId = (body.spaceId ?? "").trim();
  const status = (body.status ?? "").trim();
  const reason = (body.reason ?? "").trim().slice(0, 300);

  if (!isUuid(spaceId)) return apiFail("공간을 선택해 주세요.");
  if (status !== "approved" && status !== "rejected" && status !== "pending_review") {
    return apiFail("승인 상태를 다시 확인해 주세요.");
  }
  if (status === "rejected" && !reason) return apiFail("반려 사유를 입력해 주세요.");

  const { data, error } = await guard.client.rpc("set_space_approval", {
    p_space_id: spaceId,
    p_status: status,
    p_reason: reason,
    p_actor: "admin",
    p_actor_id: guard.userId,
  });

  if (error) {
    console.error("[api/admin/spaces/approval] 승인 처리 실패", error);
    return apiFail("승인 상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.", 500);
  }

  return NextResponse.json({ space: data });
}
