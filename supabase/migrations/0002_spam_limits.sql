-- Limits how fast the public forms can add rows, so a bot cannot fill the calendar.
-- Paste this whole file into the Supabase SQL editor and run it once, after 0001.
-- Staff and the seed script are not limited. No IP addresses are stored.

begin;

create function public.limit_public_inserts()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  from_sender integer;
  from_everyone integer;
begin
  -- The API sets this role for each request. It stays readable inside security definer.
  if current_setting('role') not in ('anon', 'authenticated')
    or public.is_staff() then
    return new;
  end if;

  -- One at a time per table, so simultaneous requests cannot slip past the counts.
  perform pg_advisory_xact_lock(hashtext('limit_public_inserts:' || tg_table_name));

  execute format(
    'select count(*) filter (where lower(email) = lower($1) and created_at > now() - interval ''1 day''),
            count(*) filter (where created_at > now() - interval ''1 hour'')
     from public.%I
     where created_at > now() - interval ''1 day''',
    tg_table_name
  ) into from_sender, from_everyone using new.email;

  -- PostgREST turns PT429 into an HTTP 429 response.
  if from_sender >= 3 or from_everyone >= 20 then
    raise exception 'Too many requests' using errcode = 'PT429';
  end if;
  return new;
end;
$$;

revoke execute on function public.limit_public_inserts() from public, anon, authenticated;

create trigger limit_public_appointments
  before insert on public.appointments
  for each row execute function public.limit_public_inserts();

create trigger limit_public_contact_requests
  before insert on public.contact_requests
  for each row execute function public.limit_public_inserts();

commit;
