import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";
import type { Plan } from "@/lib/plan-store";

export interface AdminProfile {
  email: string;
  name: string | null;
  phone: string | null;
  gender: string | null;
  plan: Plan;
  planActivatedAt: string | null;
  downloadsUsed: number;
  createdAt: string | null;
  hasPassword: boolean;
}

function readJson<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", file), "utf-8")) as T;
  } catch {
    return fallback;
  }
}

export async function getAdminProfiles(): Promise<{ profiles: AdminProfile[]; error: string | null }> {
  if (supabase) {
    const { data, error } = await supabase
      .from("profiles")
      .select("email, name, phone, gender, plan, plan_activated_at, downloads_used, created_at, password_hash")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getAdminProfiles: Supabase query failed:", error);
      return { profiles: [], error: error.message };
    }

    return {
      error: null,
      profiles: (data ?? []).map((row) => ({
        email: row.email,
        name: row.name,
        phone: row.phone,
        gender: row.gender,
        plan: row.plan as Plan,
        planActivatedAt: row.plan_activated_at,
        downloadsUsed: row.downloads_used,
        createdAt: row.created_at,
        hasPassword: !!row.password_hash,
      })),
    };
  }

  // Local JSON fallback — merge data/users.json (credentials accounts) with
  // data/plans.json (plan/download state, keyed by email for every provider).
  interface LocalUser { email: string; name: string; phone?: string; gender?: string; passwordHash?: string }
  interface LocalPlan { plan: Plan; downloadsUsed: number; planActivatedAt?: string | null }

  const users = readJson<LocalUser[]>("users.json", []);
  const plans = readJson<Record<string, LocalPlan>>("plans.json", {});

  const emails = new Set([...users.map((u) => u.email), ...Object.keys(plans)]);

  const profiles = Array.from(emails).map((email) => {
    const user = users.find((u) => u.email === email);
    const planRecord = plans[email];
    return {
      email,
      name: user?.name ?? null,
      phone: user?.phone || null,
      gender: user?.gender || null,
      plan: planRecord?.plan ?? "free",
      planActivatedAt: planRecord?.planActivatedAt ?? null,
      downloadsUsed: planRecord?.downloadsUsed ?? 0,
      createdAt: null,
      hasPassword: !!user?.passwordHash,
    };
  });

  return { profiles, error: null };
}

export async function getAdminProfile(email: string): Promise<AdminProfile | null> {
  const { profiles } = await getAdminProfiles();
  return profiles.find((p) => p.email.toLowerCase() === email.toLowerCase()) ?? null;
}
