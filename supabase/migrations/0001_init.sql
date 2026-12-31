-- Brightside Family Dental: tables, slot rules and Row Level Security.
-- Paste this whole file into the Supabase SQL editor and run it once.

begin;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  service text not null check (
    service in ('cleaning', 'whitening', 'invisalign', 'emergency', 'kids', 'restorations')
  ),
  starts_at timestamptz not null,
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  phone text not null check (char_length(phone) between 7 and 30),
  status text not null default 'new' check (
    status in ('new', 'confirmed', 'completed', 'cancelled')
  ),
  created_at timestamptz not null default now()
);

-- Prevents double booking. Cancelled appointments are left out so that
-- cancelling one frees its slot for someone else.
create unique index appointments_active_slot_key
  on public.appointments (starts_at)
  where status <> 'cancelled';

create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  service text not null check (
    service in ('cleaning', 'whitening', 'invisalign', 'emergency', 'kids', 'restorations')
  ),
  preferred_date date not null,
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  phone text not null check (char_length(phone) between 7 and 30),
  message text not null default '' check (char_length(message) <= 1000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------

-- True for half-hour starts within clinic hours, in Austin time:
-- Mon-Fri 8am-5pm, Sat 9am-1pm, closed Sunday.
create function public.is_clinic_slot(slot timestamptz)
returns boolean
language sql
stable
set search_path = ''
as $$
  select date_trunc('minute', slot) = slot
    and extract(minute from l.ts) in (0, 30)
    and case extract(isodow from l.ts)
      when 7 then false
      when 6 then l.ts::time between '09:00' and '12:30'
      else l.ts::time between '08:00' and '16:30'
    end
  from (select slot at time zone 'America/Chicago' as ts) as l;
$$;

-- Staff are marked in app_metadata, which users cannot change themselves.
-- Being signed in is not enough, because Supabase allows public sign-ups by default.
create function public.is_staff()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'staff', false);
$$;

-- Lets the booking page grey out taken times. Visitors cannot read the
-- appointments table, so this returns start times only and no patient details.
create function public.get_taken_slots()
returns table (starts_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select a.starts_at
  from public.appointments as a
  where a.status <> 'cancelled'
    and a.starts_at > now()
    and a.starts_at < now() + interval '15 days'
  order by a.starts_at;
$$;

revoke execute on function public.get_taken_slots() from public;
grant execute on function public.get_taken_slots() to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Privileges: visitors may fill in only these columns, never id or status
-- ---------------------------------------------------------------------------

revoke all on public.appointments, public.contact_requests from anon, authenticated;

grant insert (service, starts_at, name, email, phone)
  on public.appointments to anon, authenticated;
grant insert (service, preferred_date, name, email, phone, message)
  on public.contact_requests to anon, authenticated;

grant select, update, delete
  on public.appointments, public.contact_requests to authenticated;
grant all on public.appointments, public.contact_requests to service_role;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.appointments enable row level security;
alter table public.contact_requests enable row level security;

create policy "Anyone can request an open slot"
  on public.appointments for insert to anon, authenticated
  with check (
    status = 'new'
    and public.is_clinic_slot(starts_at)
    and starts_at > now()
    and starts_at < now() + interval '15 days'
  );

create policy "Staff can read appointments"
  on public.appointments for select to authenticated
  using ((select public.is_staff()));

create policy "Staff can update appointments"
  on public.appointments for update to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

create policy "Staff can delete appointments"
  on public.appointments for delete to authenticated
  using ((select public.is_staff()));

create policy "Anyone can send a contact request"
  on public.contact_requests for insert to anon, authenticated
  with check (handled = false);

create policy "Staff can read contact requests"
  on public.contact_requests for select to authenticated
  using ((select public.is_staff()));

create policy "Staff can update contact requests"
  on public.contact_requests for update to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

create policy "Staff can delete contact requests"
  on public.contact_requests for delete to authenticated
  using ((select public.is_staff()));

commit;
