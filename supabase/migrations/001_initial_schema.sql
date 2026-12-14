-- BENAISSA Dental Clinic — initial Supabase schema
-- Run this file once in Supabase SQL Editor. It creates the core tables and row-level security.
create extension if not exists pgcrypto;

create type public.app_role as enum ('patient','doctor','admin');
create type public.appointment_status as enum ('pending','accepted','rejected','cancelled','completed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'patient',
  first_name text not null,
  last_name text not null,
  phone text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.doctors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  name text not null,
  specialty text,
  active boolean not null default true,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.doctor_patients (
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (doctor_id, patient_id)
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  doctor_id uuid not null references public.doctors(id),
  appt_date date not null,
  appt_time time not null,
  reason text,
  symptoms text,
  status public.appointment_status not null default 'pending',
  visit_status text,
  queue_number integer,
  return_date date,
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.visit_notes (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id) on delete set null,
  doctor_id uuid not null references public.doctors(id),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  diagnosis text,
  notes text not null default '',
  treatment_plan text,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.doctor_schedules (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors(id) on delete cascade,
  weekday smallint not null check (weekday between 0 and 6),
  start_time time,
  end_time time,
  is_available boolean not null default true,
  unique (doctor_id, weekday)
);

create or replace function public.current_role()
returns public.app_role language sql stable security definer
set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select coalesce(public.current_role() = 'admin', false) $$;

create or replace function public.my_doctor_id()
returns uuid language sql stable security definer
set search_path = public
as $$ select id from public.doctors where user_id = auth.uid() and active = true limit 1 $$;

alter table public.profiles enable row level security;
alter table public.doctors enable row level security;
alter table public.doctor_patients enable row level security;
alter table public.appointments enable row level security;
alter table public.visit_notes enable row level security;
alter table public.messages enable row level security;
alter table public.doctor_schedules enable row level security;

create policy "profiles_read_self_admin_or_assigned_doctor" on public.profiles
for select to authenticated
using (
  id = auth.uid() or public.is_admin() or exists (
    select 1 from public.doctor_patients dp
    where dp.patient_id = profiles.id and dp.doctor_id = public.my_doctor_id()
  )
);
create policy "profiles_update_self_or_admin" on public.profiles
for update to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());
create policy "profiles_insert_self" on public.profiles
for insert to authenticated
with check (id = auth.uid() and role = 'patient');

create policy "doctors_read_authenticated" on public.doctors
for select to authenticated using (true);
create policy "doctors_admin_manage" on public.doctors
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "doctor_patients_read_scoped" on public.doctor_patients
for select to authenticated
using (public.is_admin() or doctor_id = public.my_doctor_id() or patient_id = auth.uid());
create policy "doctor_patients_admin_manage" on public.doctor_patients
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "appointments_patient_read_own" on public.appointments
for select to authenticated using (patient_id = auth.uid());
create policy "appointments_doctor_read_assigned" on public.appointments
for select to authenticated
using (doctor_id = public.my_doctor_id() and status = 'accepted');
create policy "appointments_admin_all" on public.appointments
for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "appointments_patient_request" on public.appointments
for insert to authenticated
with check (
  patient_id = auth.uid()
  and status = 'pending'
  and queue_number is null
  and admin_note is null
);

create policy "visit_notes_patient_read" on public.visit_notes
for select to authenticated using (patient_id = auth.uid());
create policy "visit_notes_doctor_read_write" on public.visit_notes
for all to authenticated
using (doctor_id = public.my_doctor_id() and exists (
  select 1 from public.doctor_patients dp
  where dp.doctor_id = visit_notes.doctor_id and dp.patient_id = visit_notes.patient_id
))
with check (doctor_id = public.my_doctor_id() and exists (
  select 1 from public.doctor_patients dp
  where dp.doctor_id = visit_notes.doctor_id and dp.patient_id = visit_notes.patient_id
));
create policy "visit_notes_admin_all" on public.visit_notes
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "messages_participants_read" on public.messages
for select to authenticated
using (
  sender_id = auth.uid() or public.is_admin() or patient_id = auth.uid()
  or exists (select 1 from public.doctor_patients dp where dp.patient_id = messages.patient_id and dp.doctor_id = public.my_doctor_id())
);
create policy "messages_send_as_self" on public.messages
for insert to authenticated with check (sender_id = auth.uid());

create policy "schedules_read_authenticated" on public.doctor_schedules
for select to authenticated using (true);
create policy "schedules_admin_manage" on public.doctor_schedules
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create index appointments_patient_date_idx on public.appointments(patient_id, appt_date desc);
create index appointments_doctor_date_idx on public.appointments(doctor_id, appt_date, appt_time);
create index visit_notes_patient_date_idx on public.visit_notes(patient_id, created_at desc);
create index messages_patient_date_idx on public.messages(patient_id, created_at);
