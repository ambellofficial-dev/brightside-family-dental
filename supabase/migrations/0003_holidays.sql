-- Closes the clinic on major US holidays. Mirrors clinicSlots() in src/lib/dates.ts.
-- Paste this whole file into the Supabase SQL editor and run it once, after 0002.
-- Existing appointments are not changed.

create or replace function public.is_clinic_slot(slot timestamptz)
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
    -- New Year's Day, July 4 and Christmas
    and to_char(l.ts, 'MM-DD') not in ('01-01', '07-04', '12-25')
    -- Memorial Day, Labor Day and Thanksgiving
    and not (extract(isodow from l.ts) = 1 and to_char(l.ts, 'MM-DD') between '05-25' and '05-31')
    and not (extract(isodow from l.ts) = 1 and to_char(l.ts, 'MM-DD') between '09-01' and '09-07')
    and not (extract(isodow from l.ts) = 4 and to_char(l.ts, 'MM-DD') between '11-22' and '11-28')
  from (select slot at time zone 'America/Chicago' as ts) as l;
$$;
