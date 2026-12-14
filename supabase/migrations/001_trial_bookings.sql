-- Noel: free trial bookings
-- Run in the Supabase SQL editor or via the CLI.

create extension if not exists "pgcrypto";

create table if not exists public.trial_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  native_language text not null check (native_language in ('russian', 'korean', 'other')),
  preferred_slot text not null,
  learn_language text not null check (
    learn_language in ('english', 'japanese', 'korean', 'chinese')
  ),
  messenger text,
  locale text default 'en',
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'closed'))
);

create index if not exists trial_bookings_created_at_idx
  on public.trial_bookings (created_at desc);

create index if not exists trial_bookings_email_idx
  on public.trial_bookings (email);

alter table public.trial_bookings enable row level security;

-- No public policies: inserts go through the Next.js API with the service role key.
-- Optional authenticated read for admins (adjust role as needed):
-- create policy "admins can read trial_bookings"
--   on public.trial_bookings for select
--   to authenticated
--   using (auth.jwt() ->> 'role' = 'admin');

comment on table public.trial_bookings is 'Free trial requests from the Noel landing page';
