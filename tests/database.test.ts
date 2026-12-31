/** Runs the real migrations in a temporary in-memory Postgres. Never touches Supabase. */
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { addDays, clinicSlots, clinicTime, clinicToday } from "@/lib/dates";

let db: PGlite;
const staff = { app_metadata: { role: "staff" } };

beforeAll(async () => {
  db = new PGlite();
  // The parts of Supabase that the migrations rely on.
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth;
    create function auth.jwt() returns jsonb language sql stable as
      $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
    grant usage on schema auth, public to anon, authenticated, service_role;
  `);
  for (const file of ["0001_init.sql", "0002_spam_limits.sql", "0003_holidays.sql"]) {
    await db.exec(readFileSync(`supabase/migrations/${file}`, "utf8"));
  }
}, 60_000);
afterAll(() => db.close());
beforeEach(() => db.exec("truncate public.appointments, public.contact_requests"));

/** Runs one statement the way the Supabase API would. Returns the row count or the error code. */
async function as(role: string, sql: string, params: unknown[] = [], claims = {}) {
  try {
    return await db.transaction(async (tx) => {
      await tx.query(
        "select set_config('role', $1, true), set_config('request.jwt.claims', $2, true)",
        [role, JSON.stringify(claims)],
      );
      const result = await tx.query(sql, params);
      return result.rows.length || (result.affectedRows ?? 0);
    });
  } catch (error) {
    return (error as { code: string }).code;
  }
}

const book = (startsAt: Date, email = "ann@example.com", role = "anon", claims = {}) =>
  as(
    role,
    "insert into public.appointments (service, starts_at, name, email, phone) values ('kids', $1, 'Ann Lee', $2, '5125550100')",
    [startsAt.toISOString(), email],
    claims,
  );
const contact = (email: string, role = "anon", claims = {}) =>
  as(
    role,
    "insert into public.contact_requests (service, preferred_date, name, email, phone) values ('kids', '2027-02-01', 'Ann Lee', $1, '5125550100')",
    [email],
    claims,
  );

const upcoming = Array.from({ length: 13 }, (_, i) =>
  clinicSlots(addDays(clinicToday(), i + 1)),
).flat();

it("allows only one active booking per slot, and frees it on cancel", async () => {
  expect(await book(upcoming[0], "a@example.com")).toBe(1);
  expect(await book(upcoming[0], "b@example.com")).toBe("23505");
  await db.exec("update public.appointments set status = 'cancelled'");
  expect(await book(upcoming[0], "b@example.com")).toBe(1);
});

it("agrees with the website about which times are slots", async () => {
  // A normal week, the weeks when the clocks change, then the weeks around each holiday.
  for (const monday of [
    "2027-01-04", "2027-03-08", "2027-11-01",
    "2026-12-28", "2027-05-24", "2027-05-31", "2028-07-03",
    "2027-09-06", "2027-09-13", "2027-11-15", "2027-11-22", "2028-12-25",
  ]) {
    const { rows } = await db.query<{ slot: Date }>(
      `select slot from generate_series($1::timestamptz, $2::timestamptz, interval '15 minutes') slot
       where public.is_clinic_slot(slot) order by slot`,
      [clinicTime(monday, 0).toISOString(), clinicTime(addDays(monday, 7), 0).toISOString()],
    );
    const expected = Array.from({ length: 7 }, (_, i) => clinicSlots(addDays(monday, i))).flat();
    expect(rows.map((row) => row.slot.toISOString())).toEqual(
      expected.map((slot) => slot.toISOString()),
    );
  }
});

it("refuses bookings outside opening hours", async () => {
  expect(await book(new Date(upcoming[0].getTime() + 5 * 60_000))).toBe("42501");
});

it("hides patient details from everyone except staff", async () => {
  await book(upcoming[0]);
  const read = "select * from public.appointments";
  expect(await as("anon", read)).toBe("42501");
  expect(await as("authenticated", read)).toBe(0);
  expect(await as("authenticated", read, [], staff)).toBe(1);
  expect(await as("anon", "select * from public.get_taken_slots()")).toBe(1);
});

it("limits each email address to 3 a day, ignoring capitals", async () => {
  for (const email of ["a@example.com", "A@example.com", "a@EXAMPLE.com"]) {
    expect(await contact(email)).toBe(1);
  }
  expect(await contact("a@example.com")).toBe("PT429");
  // Bookings are counted separately.
  expect(await book(upcoming[0], "a@example.com")).toBe(1);
});

it("limits everyone together to 20 an hour, but never staff or the seed script", async () => {
  for (let i = 0; i < 20; i++) expect(await contact(`p${i}@example.com`)).toBe(1);
  expect(await contact("late@example.com")).toBe("PT429");
  expect(await contact("late@example.com", "authenticated")).toBe("PT429");
  expect(await contact("late@example.com", "authenticated", staff)).toBe(1);
  expect(await contact("late@example.com", "service_role")).toBe(1);
});
