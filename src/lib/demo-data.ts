import type { SupabaseClient } from "@supabase/supabase-js";
// The .ts extension lets `npm run seed` load this file directly in Node.
import { addDays, clinicSlots, clinicToday } from "./dates.ts";

function check(error: { message: string } | null, action: string) {
  if (error) throw new Error(`${action}: ${error.message}`);
}

/** The nth open day from today: 0 is today (or the next open day), -1 the one before. */
function openDay(n: number): string {
  let date = clinicToday();
  while (clinicSlots(date).length === 0) date = addDays(date, 1);
  for (let left = Math.abs(n); left > 0; ) {
    date = addDays(date, Math.sign(n));
    if (clinicSlots(date).length > 0) left--;
  }
  return date;
}

// [name, service, open day, slot index within that day, status]
const samples: [string, string, number, number, string][] = [
  ["Emma Lawson", "cleaning", -3, 2, "completed"],
  ["Tom Becker", "restorations", -2, 5, "completed"],
  ["Nina Alvarez", "whitening", -2, 7, "cancelled"],
  ["Oliver Grant", "kids", -1, 1, "completed"],
  ["Sofia Marin", "cleaning", -1, 6, "completed"],
  ["Hannah Cole", "cleaning", 0, 0, "confirmed"],
  ["Luis Ortega", "restorations", 0, 3, "confirmed"],
  ["Grace Kim", "kids", 0, 6, "confirmed"],
  ["Marcus Turner", "emergency", 1, 1, "new"],
  ["Priya Shah", "whitening", 1, 4, "confirmed"],
  ["Ben Whitaker", "cleaning", 1, 6, "confirmed"],
  ["Jessica Reed", "cleaning", 2, 5, "new"],
  ["Daniel Kowalski", "invisalign", 2, 7, "confirmed"],
  ["Aisha Bello", "kids", 3, 2, "new"],
  ["Ryan Mitchell", "restorations", 3, 5, "confirmed"],
  ["Chloe Nguyen", "invisalign", 4, 3, "new"],
  ["Samuel Price", "cleaning", 5, 0, "confirmed"],
  ["Laura Bennett", "whitening", 6, 6, "new"],
];

async function seedAppointments(supabase: SupabaseClient) {
  const { error } = await supabase
    .from("appointments")
    .delete()
    .like("email", "%@example.com");
  check(error, "Clear old samples");

  let skipped = 0;
  for (const [index, sample] of samples.entries()) {
    const [name, service, day, slot, status] = sample;
    const { error: insertError } = await supabase.from("appointments").insert({
      name,
      service,
      status,
      starts_at: clinicSlots(openDay(day))[slot].toISOString(),
      email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
      phone: `(512) 555-01${String(index + 50)}`,
    });
    // 23505: someone already booked this slot for real. Leave their booking alone.
    if (insertError?.code === "23505") skipped++;
    else check(insertError, `Insert ${name}`);
  }
  return samples.length - skipped;
}

async function seedContactRequests(supabase: SupabaseClient) {
  const { error } = await supabase
    .from("contact_requests")
    .delete()
    .like("email", "%@example.com");
  check(error, "Clear old contact samples");
  const { error: insertError } = await supabase.from("contact_requests").insert([
    {
      name: "Rachel Stone",
      email: "rachel.stone@example.com",
      phone: "(512) 555-0181",
      service: "restorations",
      preferred_date: openDay(3),
      message: "Do you offer monthly payments for crowns?",
    },
    {
      name: "Kevin Doyle",
      email: "kevin.doyle@example.com",
      phone: "(512) 555-0182",
      service: "kids",
      preferred_date: openDay(4),
      message: "Could you see both of my kids back to back?",
    },
  ]);
  check(insertError, "Insert contact samples");
}

/**
 * Replaces the sample rows with fresh ones around today. Only touches rows whose
 * email ends in @example.com. Needs a client that uses the secret key.
 */
export async function refreshDemoData(supabase: SupabaseClient) {
  const count = await seedAppointments(supabase);
  await seedContactRequests(supabase);
  return count;
}
