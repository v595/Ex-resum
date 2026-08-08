import { NextResponse } from "next/server";

const ADMIN_COOKIE = "admin_auth";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  const validUser = process.env.ADMIN_USERNAME || "exresume";
  const validPass = process.env.ADMIN_PASSWORD || "123456";
  const token = process.env.ADMIN_SECRET;

  if (!token) {
    return NextResponse.json({ error: "Admin login isn't configured (missing ADMIN_SECRET)." }, { status: 500 });
  }
  if (username !== validUser || password !== validPass) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
