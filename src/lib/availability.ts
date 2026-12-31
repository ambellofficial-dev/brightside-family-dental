import "server-only";
import {
  addDays,
  BOOKING_WINDOW_DAYS,
  clinicSlots,
  clinicTime,
  clinicToday,
  formatDay,
  formatTime,
  formatWeekday,
} from "./dates";
import { createPublicClient } from "./supabase/public";

export type Slot = { startsAt: string; label: string; taken: boolean };

export type BookingDay = {
  date: string;
  weekday: string;
  label: string;
  /** Upcoming slots only. Empty when the clinic is closed or the day is over. */
  slots: Slot[];
};

/** The next 14 days with every upcoming slot. Throws if the database cannot be reached. */
export async function getAvailability(): Promise<BookingDay[]> {
  const { data, error } = await createPublicClient().rpc("get_taken_slots");
  if (error) throw new Error(`Could not load taken slots: ${error.message}`);

  const taken = new Set(data.map((row) => Date.parse(row.starts_at)));
  const now = new Date();
  const today = clinicToday(now);

  return Array.from({ length: BOOKING_WINDOW_DAYS }, (_, index) => {
    const date = addDays(today, index);
    const midday = clinicTime(date, 12 * 60);
    return {
      date,
      weekday: formatWeekday(midday),
      label: formatDay(midday),
      slots: clinicSlots(date)
        .filter((slot) => slot > now)
        .map((slot) => ({
          startsAt: slot.toISOString(),
          label: formatTime(slot),
          taken: taken.has(slot.getTime()),
        })),
    };
  });
}
