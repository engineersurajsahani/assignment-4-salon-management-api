-- Run this once in the Supabase SQL editor to create the three tables
-- the API talks to. gen_random_uuid() comes with Postgres 13+.

create table if not exists users (
  id         uuid primary key default gen_random_uuid(),
  username   text not null,
  email      text not null unique,
  password   text not null,          -- bcrypt hash, never the plain password
  created_at timestamptz not null default now()
);

create table if not exists salons (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  city       text not null,
  address    text,
  rating     numeric(2, 1) check (rating >= 0 and rating <= 5),
  created_at timestamptz not null default now()
);

create table if not exists services (
  -- on delete cascade: removing a salon removes its services too,
  -- so the API does not have to clean them up by hand.
  id           uuid primary key default gen_random_uuid(),
  salon_id     uuid not null references salons (id) on delete cascade,
  service_name text not null,
  price        numeric not null check (price >= 0),
  duration     text,
  is_available boolean not null default true,
  created_at   timestamptz not null default now()
);

create index if not exists services_salon_id_idx on services (salon_id);

-- Row Level Security is left off for this assignment: auth is handled by the
-- JWT middleware in the API, and the anon key would otherwise be blocked.
alter table users    disable row level security;
alter table salons   disable row level security;
alter table services disable row level security;
