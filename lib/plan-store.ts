import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";

// ─── Plan store ─────────────────────────────────────────────────────────────
// Uses Supabase (table: profiles) when configured, otherwise falls back to a
// local JSON file. No real billing here either way — see setPlan's caller in
// app/api/plan/activate for the mock-activation flow.

export type Plan = "free" | "annual";

interface PlanRecord {
  plan: Plan;
  downloadsUsed: number;
  planActivatedAt: string | null;
}

const DATA_DIR = path.join(process.cwd(), "data");
const PLANS_FILE = path.join(DATA_DIR, "plans.json");

export const FREE_PLAN_DOWNLOAD_LIMIT = 1;

const DEFAULT_RECORD: PlanRecord = { plan: "free", downloadsUsed: 0, planActivatedAt: null };

function readPlans(): Record<string, PlanRecord> {
  try {
    const raw = fs.readFileSync(PLANS_FILE, "utf-8");
    return JSON.parse(raw) as Record<string, PlanRecord>;
  } catch {
    return {};
  }
}

function writePlans(plans: Record<string, PlanRecord>) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PLANS_FILE, JSON.stringify(plans, null, 2), "utf-8");
}

function normalize(email: string) {
  return email.trim().toLowerCase();
}

export async function getPlanRecord(email: string): Promise<PlanRecord> {
  const key = normalize(email);

  if (supabase) {
    const { data } = await supabase
      .from("profiles")
      .select("plan, downloads_used, plan_activated_at")
      .eq("email", key)
      .maybeSingle();
    if (!data) return DEFAULT_RECORD;
    return {
      plan: data.plan as Plan,
      downloadsUsed: data.downloads_used,
      planActivatedAt: data.plan_activated_at,
    };
  }

  const plans = readPlans();
  return plans[key] ?? DEFAULT_RECORD;
}

export async function setPlan(email: string, plan: Plan): Promise<PlanRecord> {
  const key = normalize(email);
  const activatedAt = plan === "annual" ? new Date().toISOString() : null;

  if (supabase) {
    const { data: existing } = await supabase
      .from("profiles")
      .select("downloads_used, plan_activated_at")
      .eq("email", key)
      .maybeSingle();
    const downloadsUsed = existing?.downloads_used ?? 0;
    const planActivatedAt = plan === "annual" ? activatedAt : (existing?.plan_activated_at ?? null);
    const { error } = await supabase
      .from("profiles")
      .upsert({ email: key, plan, downloads_used: downloadsUsed, plan_activated_at: planActivatedAt });
    if (error) throw new Error(error.message);
    return { plan, downloadsUsed, planActivatedAt };
  }

  const plans = readPlans();
  const prev = plans[key] ?? DEFAULT_RECORD;
  const record: PlanRecord = {
    ...prev,
    plan,
    planActivatedAt: plan === "annual" ? activatedAt : prev.planActivatedAt,
  };
  plans[key] = record;
  writePlans(plans);
  return record;
}

export async function registerDownload(email: string): Promise<{ allowed: boolean; record: PlanRecord }> {
  const key = normalize(email);

  if (supabase) {
    const { data } = await supabase
      .from("profiles")
      .select("plan, downloads_used, plan_activated_at")
      .eq("email", key)
      .maybeSingle();
    const record: PlanRecord = data
      ? { plan: data.plan as Plan, downloadsUsed: data.downloads_used, planActivatedAt: data.plan_activated_at }
      : DEFAULT_RECORD;

    if (record.plan === "free" && record.downloadsUsed >= FREE_PLAN_DOWNLOAD_LIMIT) {
      return { allowed: false, record };
    }

    const updated: PlanRecord = { ...record, downloadsUsed: record.downloadsUsed + 1 };
    const { error } = await supabase
      .from("profiles")
      .upsert({
        email: key,
        plan: updated.plan,
        downloads_used: updated.downloadsUsed,
        plan_activated_at: updated.planActivatedAt,
      });
    if (error) throw new Error(error.message);
    return { allowed: true, record: updated };
  }

  const plans = readPlans();
  const record: PlanRecord = plans[key] ?? DEFAULT_RECORD;

  if (record.plan === "free" && record.downloadsUsed >= FREE_PLAN_DOWNLOAD_LIMIT) {
    return { allowed: false, record };
  }

  const updated: PlanRecord = { ...record, downloadsUsed: record.downloadsUsed + 1 };
  plans[key] = updated;
  writePlans(plans);
  return { allowed: true, record: updated };
}
