import { cookies } from "next/headers";

export async function isAdminAuthed(): Promise<boolean> {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  const cookieStore = await cookies();
  return cookieStore.get("admin_auth")?.value === secret;
}
