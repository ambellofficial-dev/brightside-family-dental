import type { ReactNode } from "react";
import type { BookingDay } from "@/lib/availability";
import { clinic } from "@/lib/clinic";
import { Option } from "./option";

export function isOpen(day: BookingDay) {
  return day.slots.some((slot) => !slot.taken);
}

/** Finds the chosen day, and the chosen slot only while it is still free. */
export function findSelection(
  days: BookingDay[],
  date?: string,
  startsAt?: string,
) {
  const day = days.find((candidate) => candidate.date === date);
  const slot = day?.slots.find(
    (candidate) => candidate.startsAt === startsAt && !candidate.taken,
  );
  return { day, slot };
}

export function Group({
  legend,
  error,
  children,
}: {
  legend: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-bold">{legend}</legend>
      {children}
      {error && (
        <p className="mt-2 text-sm font-medium text-red-700">{error}</p>
      )}
    </fieldset>
  );
}

/** Day and time choices, shared by public booking and staff rescheduling. */
export function SlotPicker({
  days,
  date,
  startsAt,
  onDateChange,
  onTimeChange,
  error,
  notice,
}: {
  days: BookingDay[];
  date?: string;
  startsAt?: string;
  onDateChange: (date: string) => void;
  onTimeChange: (startsAt: string) => void;
  error?: string;
  notice?: string;
}) {
  const { day, slot } = findSelection(days, date, startsAt);

  return (
    <>
      <Group legend="Choose a day">
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7 lg:grid-cols-5 xl:grid-cols-7">
          {days.map((option) => {
            const open = isOpen(option);
            return (
              <Option
                key={option.date}
                name="date"
                value={option.date}
                checked={date === option.date}
                disabled={!open}
                onChange={() => onDateChange(option.date)}
                className="min-h-17"
              >
                <span>
                  <span className="block text-xs">{option.weekday}</span>
                  <span className="block text-[15px] whitespace-nowrap">
                    {option.label}
                  </span>
                  {!open && (
                    <span className="block text-xs">
                      {option.slots.length === 0 ? "Closed" : "Full"}
                    </span>
                  )}
                </span>
              </Option>
            );
          })}
        </div>
      </Group>

      <Group legend="Available times" error={error}>
        {notice && (
          <p
            role="alert"
            className="mb-3 rounded-field border border-amber-300 bg-amber-50 px-4 py-3 font-semibold text-amber-950"
          >
            {notice}
          </p>
        )}
        {day ? (
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {day.slots.map((option) => (
              <Option
                key={option.startsAt}
                name="startsAt"
                value={option.startsAt}
                checked={slot?.startsAt === option.startsAt}
                disabled={option.taken}
                onChange={() => onTimeChange(option.startsAt)}
                className="text-[15px] whitespace-nowrap"
              >
                <span className={option.taken ? "line-through" : undefined}>
                  {option.label}
                </span>
                {option.taken && <span className="sr-only">(taken)</span>}
              </Option>
            ))}
          </div>
        ) : (
          <p className="text-ink-soft">
            No online times are open right now. Please call {clinic.phone}.
          </p>
        )}
        <p className="mt-3 text-sm text-ink-soft">
          Times are in Austin (Central) time.
        </p>
      </Group>
    </>
  );
}
