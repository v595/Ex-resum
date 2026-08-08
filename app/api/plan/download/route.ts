import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { registerDownload, FREE_PLAN_DOWNLOAD_LIMIT } from "@/lib/plan-store";

export async function POST() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  }

  const { allowed, record } = await registerDownload(session.user.email);
  return NextResponse.json({
    allowed,
    plan: record.plan,
    downloadsUsed: record.downloadsUsed,
    limit: record.plan === "free" ? FREE_PLAN_DOWNLOAD_LIMIT : null,
  });
}
