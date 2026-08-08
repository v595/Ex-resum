import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { supabase } from "@/lib/supabase";

// ─── User store ─────────────────────────────────────────────────────────────
// Uses Supabase (table: profiles) when SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY
// are configured. Otherwise falls back to a local JSON file — fine for local
// dev, but the filesystem is ephemeral on serverless platforms (Vercel), so
// registrations won't persist there without Supabase configured.

interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  passwordHash: string;
}

export interface SignupDetails {
  name: string;
  email: string;
  password: string;
  phone?: string;
  gender?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function readUsers(): StoredUser[] {
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf-8");
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function normalize(email: string) {
  return email.trim().toLowerCase();
}

export async function createUser({ name, email, password, phone, gender }: SignupDetails) {
  const normalizedEmail = normalize(email);
  const displayName = name.trim() || normalizedEmail.split("@")[0];
  const passwordHash = await bcrypt.hash(password, 10);

  if (supabase) {
    const { data: existing } = await supabase
      .from("profiles")
      .select("email")
      .eq("email", normalizedEmail)
      .maybeSingle();
    if (existing) throw new Error("An account with this email already exists.");

    const { error } = await supabase.from("profiles").insert({
      email: normalizedEmail,
      name: displayName,
      phone: phone?.trim() || null,
      gender: gender || null,
      password_hash: passwordHash,
    });
    if (error) throw new Error(error.message);

    return { id: normalizedEmail, name: displayName, email: normalizedEmail };
  }

  const users = readUsers();
  if (users.some((u) => u.email === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: displayName,
    email: normalizedEmail,
    phone: phone?.trim() || "",
    gender: gender || "",
    passwordHash,
  };
  writeUsers([...users, user]);
  return { id: user.id, name: user.name, email: user.email };
}

export interface ProfileEdits {
  name?: string;
  phone?: string;
  gender?: string;
}

export async function updateProfile(email: string, edits: ProfileEdits) {
  const normalizedEmail = normalize(email);
  const patch: Record<string, string> = {};
  if (edits.name !== undefined) patch.name = edits.name.trim();
  if (edits.phone !== undefined) patch.phone = edits.phone.trim();
  if (edits.gender !== undefined) patch.gender = edits.gender;

  if (supabase) {
    const { error } = await supabase.from("profiles").upsert({ email: normalizedEmail, ...patch });
    if (error) throw new Error(error.message);
    return;
  }

  const users = readUsers();
  const idx = users.findIndex((u) => u.email === normalizedEmail);
  if (idx === -1) {
    users.push({
      id: crypto.randomUUID(),
      name: patch.name ?? normalizedEmail.split("@")[0],
      email: normalizedEmail,
      phone: patch.phone ?? "",
      gender: patch.gender ?? "",
      passwordHash: "",
    });
  } else {
    users[idx] = { ...users[idx], ...patch };
  }
  writeUsers(users);
}

export async function verifyUser(email: string, password: string) {
  const normalizedEmail = normalize(email);

  if (supabase) {
    const { data } = await supabase
      .from("profiles")
      .select("name, email, password_hash")
      .eq("email", normalizedEmail)
      .maybeSingle();
    if (!data?.password_hash) return null;
    const valid = await bcrypt.compare(password, data.password_hash);
    if (!valid) return null;
    return { id: data.email, name: data.name ?? data.email.split("@")[0], email: data.email };
  }

  const users = readUsers();
  const user = users.find((u) => u.email === normalizedEmail);
  if (!user) return null;
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return null;
  return { id: user.id, name: user.name, email: user.email };
}
