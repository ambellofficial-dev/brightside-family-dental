"use server";

import { getAvailability, type BookingDay } from "@/lib/availability";
import { clinic } from "@/lib/clinic";
import { formatSlot } from "@/lib/dates";
import { serviceLabel } from "@/lib/services";
import { isTrapped, RATE_LIMITED } from "@/lib/spam";
import { createPublicClient } from "@/lib/supabase/public";
import { bookingSchema, fieldErrors, type FieldErrors } from "@/lib/validation";

export type BookingField = keyof typeof bookingSchema.shape;

export type BookingState =
  | { status: "idle" }
  | { status: "invalid"; message: string; errors: FieldErrors<BookingField> }
  | { status: "conflict"; message: string; days: BookingDay[] }
  | { status: "error"; message: string }
  | {
      status: "success";
      booking: { name: string; email: string; service: string; when: string };
    };

const UNIQUE_VIOLATION = "23505";

const conflictMessage =
  "Sorry, that time was just taken. We’ve kept your details, so just pick another time.";

export async function bookAppointment(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const parsed = bookingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "invalid",
      message: "Please check the highlighted fields.",
      errors: fieldErrors<BookingField>(parsed.error),
    };
  }
  const failed: BookingState = {
    status: "error",
    message: `We couldn’t book your visit. Please try again or call ${clinic.phone}.`,
  };
  if (isTrapped(formData)) return failed;

  const { startsAt, ...details } = parsed.data;

  try {
    const days = await getAvailability();
    const slot = days
      .flatMap((day) => day.slots)
      .find((candidate) => candidate.startsAt === startsAt);
    // Missing means the time has passed since the page loaded, or was never offered.
    if (!slot) {
      return {
        status: "conflict",
        message: "That time is no longer available. Please pick another.",
        days,
      };
    }
    if (slot.taken) {
      return { status: "conflict", message: conflictMessage, days };
    }

    const { error } = await createPublicClient()
      .from("appointments")
      .insert({ ...details, starts_at: startsAt });

    // Two people can pass the check above at once. The unique index decides who gets the slot.
    if (error?.code === UNIQUE_VIOLATION) {
      return {
        status: "conflict",
        message: conflictMessage,
        days: await getAvailability(),
      };
    }
    if (error?.code === RATE_LIMITED) {
      return {
        status: "error",
        message: `Too many requests right now. Please try again later or call ${clinic.phone}.`,
      };
    }
    if (error) throw new Error(`${error.code}: ${error.message}`);
  } catch (error) {
    console.error("Booking failed:", error);
    return failed;
  }

  return {
    status: "success",
    booking: {
      name: details.name,
      email: details.email,
      service: serviceLabel(details.service),
      when: formatSlot(new Date(startsAt)),
    },
  };
}
