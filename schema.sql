-- Salon Management API — Supabase schema.
-- Run this once in the Supabase dashboard: SQL Editor → New query → Run.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- users
create table if not exists public.users (
  id         uuid primary key default gen_random_uuid(),
  username   text        not null unique,
  email      text        not null unique,
  password   text        not null,           -- bcrypt hash, never plain text
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------- salons
create table if not exists public.salons (
  id         uuid primary key default gen_random_uuid(),
  name       text        not null,
  city       text        not null,
  address    text        not null,
  rating     numeric(2,1) not null default 0 check (rating >= 0 and rating <= 5),
  created_at timestamptz not null default now()
);

create index if not exists salons_rating_idx on public.salons (rating desc);
create index if not exists salons_city_idx   on public.salons (lower(city));

-- ------------------------------------------------------------- services
create table if not exists public.services (
  id           uuid primary key default gen_random_uuid(),
  salon_id     uuid        not null references public.salons (id) on delete cascade,
  service_name text        not null,
  price        numeric(10,2) not null check (price >= 0),
  duration     text        not null,          -- e.g. '40 min'
  is_available boolean     not null default true,
  created_at   timestamptz not null default now()
);

create index if not exists services_salon_id_idx  on public.services (salon_id);
create index if not exists services_available_idx on public.services (is_available);

-- ------------------------------------------------------------------ RLS
-- The API authenticates with the service_role key, which bypasses RLS.
-- RLS is enabled with no public policies so the anon key cannot read these
-- tables directly from a browser.
alter table public.users    enable row level security;
alter table public.salons   enable row level security;
alter table public.services enable row level security;
