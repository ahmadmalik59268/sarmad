export const SUPABASE_SQL_SCHEMA = `-- Sarmad Cabs — Complete Supabase PostgreSQL Schema, RLS, Seed & Dashboard Queries
-- Run this entire script ONCE inside Supabase SQL Editor (Dashboard -> SQL Editor).

create extension if not exists pgcrypto;

-- 1. Profiles table linked to auth.users (Admin authentication only on /admin)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    lower(new.email),
    new.raw_user_meta_data->>'phone',
    'customer'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = excluded.full_name;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

-- 2. Site Settings, Fleet Vehicles, Routes, Ziyarat, Bookings, FAQs, Testimonials & Contact Messages
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  brand_name text not null default 'Sarmad Cabs',
  brand_tagline text not null default 'Makkah · Madinah · Jeddah',
  phone_display text not null default '+966 590 26 24 25',
  phone_short text not null default '+966 590 26 24 25',
  phone_href text not null default 'tel:+966590262425',
  email text not null default 'sarmadcab@gmail.com',
  email_href text not null default 'mailto:sarmadcab@gmail.com',
  whatsapp_display text not null default '+966 590 26 24 25',
  whatsapp_href text not null default 'https://wa.me/966590262425',
  address_line text not null default 'MBPA4101, 6769, Az Zahir, Makkah 24222, Saudi Arabia',
  address_city text not null default 'Makkah, Saudi Arabia',
  maps_href text not null default 'https://www.google.com/maps/search/?api=1&query=MBPA4101+6769+Az+Zahir+Makkah+24222+Saudi+Arabia',
  hours text not null default '24/7 Dispatch & Airport Pickup Support',
  sar_per_usd numeric(6,2) not null default 3.75,
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  tagline text not null default '',
  seats int not null check (seats > 0),
  doors int not null default 4,
  luggage_count int not null default 3,
  luggage_label text not null default '',
  starting_fare_sar numeric(10,2) not null,
  fare_multiplier numeric(5,2) not null default 1.00,
  images jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  short_description text not null default '',
  full_description text not null default '',
  ideal_for jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.routes (
  id text primary key,
  type text not null check (type in ('airport', 'intercity', 'local')),
  from_location text not null,
  to_location text not null,
  label text not null,
  distance_km int not null default 0,
  duration_label text not null default '',
  base_fare_sar numeric(10,2) not null,
  popular boolean not null default false,
  via_stop text,
  highlights jsonb not null default '[]'::jsonb,
  image text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ziyarat_packages (
  id text primary key,
  slug text unique not null,
  region text not null check (region in ('Makkah', 'Madinah', 'Taif', 'Badr')),
  title text not null,
  subtitle text not null default '',
  duration text not null default '',
  base_fare_sar numeric(10,2) not null,
  description text not null default '',
  stops jsonb not null default '[]'::jsonb,
  includes jsonb not null default '[]'::jsonb,
  image text not null default '',
  recommended_vehicle_ids jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Driver Assigned', 'Completed', 'Cancelled')),
  mode text not null default 'single' check (mode in ('single', 'cart')),
  rides jsonb not null default '[]'::jsonb,
  passenger_info jsonb not null default '{}'::jsonb,
  total_fare_sar numeric(10,2) not null default 0,
  driver_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id text primary key,
  category text not null,
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  trip_tag text not null,
  quote text not null,
  image text not null default '',
  rating int not null default 5 check (rating between 1 and 5),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null default '',
  email text not null default '',
  subject text not null default '',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Grant schema and table permissions to anon and authenticated roles
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on all tables in schema public to anon, authenticated, service_role;
grant all privileges on all sequences in schema public to anon, authenticated, service_role;
grant all privileges on all functions in schema public to anon, authenticated, service_role;

alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;

-- 4. Row Level Security Policies
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.vehicles enable row level security;
alter table public.routes enable row level security;
alter table public.ziyarat_packages enable row level security;
alter table public.bookings enable row level security;
alter table public.faqs enable row level security;
alter table public.testimonials enable row level security;
alter table public.contact_messages enable row level security;

-- Profiles
create policy "Users view own profile" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Admins manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- Site Settings
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Admins manage site_settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- Vehicles
create policy "Public read vehicles" on public.vehicles for select using (active = true or public.is_admin());
create policy "Admins manage vehicles" on public.vehicles for all using (public.is_admin()) with check (public.is_admin());

-- Routes
create policy "Public read routes" on public.routes for select using (active = true or public.is_admin());
create policy "Admins manage routes" on public.routes for all using (public.is_admin()) with check (public.is_admin());

-- Ziyarat
create policy "Public read ziyarat" on public.ziyarat_packages for select using (active = true or public.is_admin());
create policy "Admins manage ziyarat" on public.ziyarat_packages for all using (public.is_admin()) with check (public.is_admin());

-- FAQs
create policy "Public read faqs" on public.faqs for select using (active = true or public.is_admin());
create policy "Admins manage faqs" on public.faqs for all using (public.is_admin()) with check (public.is_admin());

-- Testimonials
create policy "Public read testimonials" on public.testimonials for select using (active = true or public.is_admin());
create policy "Admins manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

-- Bookings (Allow public insert and lookup by reference)
create policy "Public create bookings" on public.bookings for insert with check (true);
create policy "Public read bookings for tracking" on public.bookings for select using (true);
create policy "Admins manage all bookings" on public.bookings for all using (public.is_admin()) with check (public.is_admin());

-- Contact Messages (Allow public insert and read)
create policy "Public send contact messages" on public.contact_messages for insert with check (true);
create policy "Public read contact messages" on public.contact_messages for select using (true);
create policy "Admins manage contact messages" on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());
`;

export const SUPABASE_PERMISSIONS_FIX_SQL = `-- Run this in Supabase SQL Editor to grant instant access to Sarmad Cabs:
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on all tables in schema public to anon, authenticated, service_role;
grant all privileges on all sequences in schema public to anon, authenticated, service_role;
grant all privileges on all functions in schema public to anon, authenticated, service_role;

alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;

-- Ensure public insert and select policies are active for direct orders and inquiries:
alter table public.bookings enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Public create bookings" on public.bookings;
create policy "Public create bookings" on public.bookings for insert with check (true);

drop policy if exists "Public read bookings for tracking" on public.bookings;
create policy "Public read bookings for tracking" on public.bookings for select using (true);

drop policy if exists "Public send contact messages" on public.contact_messages;
create policy "Public send contact messages" on public.contact_messages for insert with check (true);

drop policy if exists "Public read contact messages" on public.contact_messages;
create policy "Public read contact messages" on public.contact_messages for select using (true);
`;
