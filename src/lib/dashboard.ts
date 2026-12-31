import "server-only";
import { requireStaff } from "./auth";
import { addDays, clinicTime, clinicToday, weekday } from "./dates";
import type { AppointmentStatus, Database } from "./supabase/types";

export type Appointment =
  Database["public"]["Tables"]["appointments"]["Row"];
export type ContactRequest =
  Database["public"]["Tables"]["contact_requests"]["Row"];

export const LIST_LIMIT = 200;

function unwrap<T>(
  result: { data: T; error: { message: string } | null },
  what: string,
): NonNullable<T> {
  if (result.error || result.data == null) {
    throw new Error(`Could not load ${what}: ${result.error?.message}`);
  }
  return result.data;
}

export async function getStats() {
  const { supabase } = await requireStaff();
  const today = clinicToday();
  const monday = addDays(today, -((weekday(today) + 6) % 7));

  const count = () =>
    supabase.from("appointments").select("id", { count: "exact", head: true });
  const between = (from: string, to: string) =>
    count()
      .neq("status", "cancelled")
      .gte("starts_at", clinicTime(from, 0).toISOString())
      .lt("starts_at", clinicTime(to, 0).toISOString());

  const [fresh, day, week] = await Promise.all([
    count().eq("status", "new"),
    between(today, addDays(today, 1)),
    between(monday, addDays(monday, 7)),
  ]);
  for (const { error } of [fresh, day, week]) {
    if (error) throw new Error(`Could not load stats: ${error.message}`);
  }
  return {
    fresh: fresh.count ?? 0,
    today: day.count ?? 0,
    week: week.count ?? 0,
  };
}

/** Upcoming appointments first (soonest at the top), then past ones (latest first). */
export async function getAppointments(status?: AppointmentStatus) {
  const { supabase } = await requireStaff();
  let query = supabase
    .from("appointments")
    .select("*")
    .order("starts_at", { ascending: false })
    .limit(LIST_LIMIT);
  if (status) query = query.eq("status", status);
  const rows = unwrap(await query, "appointments");

  const now = Date.now();
  const upcoming = rows.filter((row) => Date.parse(row.starts_at) >= now);
  const past = rows.filter((row) => Date.parse(row.starts_at) < now);
  return [...upcoming.reverse(), ...past];
}

export async function getContactRequests() {
  const { supabase } = await requireStaff();
  return unwrap(
    await supabase
      .from("contact_requests")
      .select("*")
      .order("handled")
      .order("created_at", { ascending: false })
      .limit(50),
    "contact requests",
  );
}
