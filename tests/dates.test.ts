import { describe, expect, it } from "vitest";
import { addDays, clinicSlots, clinicTime, clinicToday, formatSlot } from "@/lib/dates";

describe("clinic dates", () => {
  it("uses the date in Austin, not the server's date", () => {
    expect(clinicToday(new Date("2027-01-05T05:59:00Z"))).toBe("2027-01-04");
    expect(clinicToday(new Date("2027-01-05T06:00:00Z"))).toBe("2027-01-05");
  });

  it("keeps opening time at 8am when the clocks change", () => {
    // Daylight saving starts Sunday, March 14, 2027 and ends Sunday, November 7.
    expect(clinicTime("2027-03-12", 480).toISOString()).toBe("2027-03-12T14:00:00.000Z");
    expect(clinicTime("2027-03-15", 480).toISOString()).toBe("2027-03-15T13:00:00.000Z");
    expect(clinicTime("2027-11-08", 480).toISOString()).toBe("2027-11-08T14:00:00.000Z");
  });

  it("offers half-hour slots within opening hours", () => {
    const label = (date: string) => clinicSlots(date).map(formatSlot);
    expect(label("2027-01-04")).toHaveLength(18);
    expect(label("2027-01-04").at(-1)).toBe("Mon, Jan 4 at 4:30 PM");
    expect(label("2027-01-09")).toHaveLength(8);
    expect(label("2027-01-09").at(-1)).toBe("Sat, Jan 9 at 12:30 PM");
    expect(label("2027-01-10")).toEqual([]);
  });

  it("closes on major holidays only", () => {
    const holidays = ["2027-01-01", "2027-05-31", "2028-07-04", "2027-09-06", "2027-11-25", "2028-12-25"];
    for (const date of holidays) expect(clinicSlots(date), date).toEqual([]);
    const open = ["2027-01-02", "2027-05-24", "2028-07-05", "2027-09-13", "2027-11-18", "2028-12-26"];
    for (const date of open) expect(clinicSlots(date), date).not.toEqual([]);
  });

  it("adds days across months and years", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-03-01", -1)).toBe("2027-02-28");
  });
});
