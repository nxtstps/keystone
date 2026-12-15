-- Nxt AI Compliance Keystone — new-table template (Tier 1+, Supabase/Postgres)
--
-- COPY THIS SHAPE for every new table in a client-reachable schema. The point: RLS is enabled
-- AND default grants are revoked IN THE SAME MIGRATION that creates the table. A table created
-- without this is readable column-by-column by any JWT through the data API (PostgREST),
-- bypassing your app's serializers entirely, from the first second it exists.

create table if not exists public.example_items (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users (id) on delete cascade,
  title       text not null,
  created_at  timestamptz not null default now()
);

-- 1) Enable Row Level Security. Without this, RLS policies are not even consulted.
alter table public.example_items enable row level security;

-- 2) Revoke the default/implicit grants, then grant back only what a surface needs.
--    (ADR-style default grants to anon/authenticated are forgeable via direct PostgREST.)
revoke all on public.example_items from anon, authenticated;
grant select, insert, update, delete on public.example_items to authenticated;  -- scope as needed
-- grant nothing to anon unless this table is genuinely public.

-- 3) Policies: say exactly who can do what. Default-deny is the floor; these open the minimum.
create policy "owner can read own rows"
  on public.example_items for select
  to authenticated
  using (owner_id = auth.uid());

create policy "owner can write own rows"
  on public.example_items for all
  to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Server-only tables (no client access at all): skip the grants to authenticated entirely,
-- keep RLS enabled, and reach the table only through the service role in server code.

-- MIGRATIONS ARE ADDITIVE: never edit this file after it is committed. A new change = a new
-- migration. Destructive changes (drop/alter-drop/type-narrowing) are human-gated.
