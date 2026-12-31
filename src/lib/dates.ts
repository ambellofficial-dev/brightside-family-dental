/** Clinic calendar rules. Every date here is in Austin time, wherever the server runs. */
export const CLINIC_TIME_ZONE = "America/Chicago";

export const BOOKING_WINDOW_DAYS = 14;
const SLOT_MINUTES = 30;

/** Today's date at the clinic as YYYY-MM-DD. */
export function clinicToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Day of the week for a YYYY-MM-DD date, where 0 is Sunday. */
export function weekday(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay();
}

export function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Minutes between UTC and clinic time at a given moment (negative in Austin). */
function clinicOffsetMinutes(at: Date): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: CLINIC_TIME_ZONE,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(at)
      .map(({ type, value }) => [type, Number(value)]),
  );
  const local = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
  );
  return Math.round((local - at.getTime()) / 60_000);
}

/** Converts a clinic date and minutes after midnight to an exact moment. */
export function clinicTime(isoDate: string, minutes: number): Date {
  // Clocks change at 2am, so the offset at midday holds for all opening hours.
  const offset = clinicOffsetMinutes(new Date(`${isoDate}T18:00:00Z`));
  const midnight = Date.parse(`${isoDate}T00:00:00Z`);
  return new Date(midnight + (minutes - offset) * 60_000);
}

/** New Year's Day, Memorial Day, July 4, Labor Day, Thanksgiving and Christmas. */
function isHoliday(isoDate: string): boolean {
  const monthDay = isoDate.slice(5);
  if (["01-01", "07-04", "12-25"].includes(monthDay)) return true;
  const day = weekday(isoDate);
  return (
    (day === 1 && monthDay >= "05-25" && monthDay <= "05-31") ||
    (day === 1 && monthDay >= "09-01" && monthDay <= "09-07") ||
    (day === 4 && monthDay >= "11-22" && monthDay <= "11-28")
  );
}

/** Every slot start on a date. Empty when the clinic is closed. Mirrors is_clinic_slot() in SQL. */
export function clinicSlots(isoDate: string): Date[] {
  const day = weekday(isoDate);
  if (day === 0 || isHoliday(isoDate)) return [];
  const [open, close] = day === 6 ? [9 * 60, 13 * 60] : [8 * 60, 17 * 60];
  const slots: Date[] = [];
  for (let minutes = open; minutes < close; minutes += SLOT_MINUTES) {
    slots.push(clinicTime(isoDate, minutes));
  }
  return slots;
}

function format(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: CLINIC_TIME_ZONE,
    ...options,
  })
    .format(date)
    .replace(/\u202f/g, " ");
}

/** 10:30 AM */
export function formatTime(date: Date): string {
  return format(date, { hour: "numeric", minute: "2-digit" });
}

/** Wed */
export function formatWeekday(date: Date): string {
  return format(date, { weekday: "short" });
}

/** Oct 28 */
export function formatDay(date: Date): string {
  return format(date, { month: "short", day: "numeric" });
}

/** Wed, Oct 28 at 10:30 AM */
export function formatSlot(date: Date): string {
  return `${formatWeekday(date)}, ${formatDay(date)} at ${formatTime(date)}`;
}
