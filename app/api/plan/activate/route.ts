import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { setPlan } from "@/lib/plan-store";

export async function POST() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  }

  const record = await setPlan(session.user.email, "annual");
  return NextResponse.json({ plan: record.plan });
}
