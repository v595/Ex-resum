import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { updateProfile } from "@/lib/users-store";
import { getAdminProfile } from "@/lib/admin-data";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  }

  const profile = await getAdminProfile(session.user.email);
  return NextResponse.json({ profile });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  }

  const { name, phone, gender } = await req.json();

  try {
    await updateProfile(session.user.email, { name, phone, gender });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update profile.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
