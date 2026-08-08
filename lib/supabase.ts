import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL?.trim();
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

// null when not configured (or misconfigured) — every store falls back to
// the local JSON files in that case, so a bad/missing Supabase env var can
// never take down the rest of the app (auth included).
let client: SupabaseClient | null = null;
if (url && serviceKey) {
  try {
    client = createClient(url, serviceKey, { auth: { persistSession: false } });
  } catch (err) {
    console.error("Failed to initialize Supabase client — falling back to local JSON store:", err);
    client = null;
  }
}

export const supabase = client;
export const isSupabaseConfigured = supabase !== null;
