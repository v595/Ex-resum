-- Run this once in your Supabase project's SQL editor (Dashboard -> SQL Editor -> New query).
-- Replaces the local data/users.json + data/plans.json files with a real database table.

create table if not exists profiles (
  email text primary key,
  name text,
  phone text,
  gender text,
  password_hash text,              -- null for OAuth-only accounts (Google/Facebook/GitHub)
  plan text not null default 'free' check (plan in ('free', 'annual')),
  plan_activated_at timestamptz,   -- when the account last switched to Annual
  downloads_used integer not null default 0,
  created_at timestamptz not null default now()
);

-- Locks the table down from the client-side anon/authenticated roles.
-- The app only ever talks to this table server-side using the service role
-- key, which bypasses RLS, so this is safe and recommended.
alter table profiles enable row level security;

-- Some Supabase projects don't auto-grant the service role on tables created
-- via the SQL editor — run these too if you hit "permission denied for table".
grant usage on schema public to service_role;
grant all privileges on table public.profiles to service_role;

-- ─── Migration for an existing table ───────────────────────────────────────
-- If you already ran the block above before phone/gender/plan_activated_at
-- existed, run this instead to add the new columns without losing data:
--
-- alter table profiles add column if not exists phone text;
-- alter table profiles add column if not exists gender text;
-- alter table profiles add column if not exists plan_activated_at timestamptz;
