import { NextResponse } from "next/server";
import { isAdminAuthed } from "@/lib/admin-auth";
import { setPlan } from "@/lib/plan-store";

export async function POST(req: Request) {
  if (!(await isAdminAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { email, plan } = await req.json();
  if (typeof email !== "string" || (plan !== "free" && plan !== "annual")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const record = await setPlan(email, plan);
  return NextResponse.json({ ok: true, record });
}
