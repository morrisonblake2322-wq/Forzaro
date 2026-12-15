-- Run in a new Supabase project's SQL editor. No service role key needed.
create table public.fitness_snapshots (
 user_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 5000000),
 revision integer not null default 1 check (revision > 0)
);
alter table public.fitness_snapshots enable row level security;
revoke all on public.fitness_snapshots from anon, authenticated;
grant select, insert, update on public.fitness_snapshots to authenticated;
create policy own_read on public.fitness_snapshots for select to authenticated using ((select auth.uid()) = user_id);
create policy own_insert on public.fitness_snapshots for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_update on public.fitness_snapshots for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- V4.2 migration: run this section only if V4.1 is already installed.
create table public.billing_customers (
 user_id uuid primary key references auth.users(id) on delete cascade,
 customer_id text unique not null
);
alter table public.billing_customers enable row level security;
revoke all on public.billing_customers from anon, authenticated;
grant select, insert on public.billing_customers to service_role;
