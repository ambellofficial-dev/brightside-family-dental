import { z } from "zod";
import { clinicSlots, clinicToday } from "./dates";
import { serviceSlugs } from "./services";

/** Shared by the contact form and the booking flow. */
export const personFields = {
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .max(254, "Enter a shorter email address.")
    .pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(30, "Enter a shorter phone number.")
    .refine(
      (value) =>
        /^[\d\s().+-]+$/.test(value) &&
        /^1?\d{10}$/.test(value.replace(/\D/g, "")),
      "Enter a 10-digit US phone number.",
    ),
};

export const contactSchema = z.object({
  ...personFields,
  service: z.enum(serviceSlugs, "Choose a service."),
  preferredDate: z.iso
    .date("Choose a date.")
    .refine((date) => date >= clinicToday(), "Choose today or a later date.")
    .refine(
      (date) => clinicSlots(date).length > 0,
      "We’re closed on Sundays and major holidays. Choose another day.",
    ),
  message: z
    .string()
    .trim()
    .max(1000, "Keep your message under 1,000 characters."),
});

export const bookingSchema = z.object({
  ...personFields,
  service: z.enum(serviceSlugs, "Choose a service."),
  startsAt: z.iso.datetime("Choose a time."),
});

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

/** First error message for each field. */
export function fieldErrors<T extends string>(
  error: z.ZodError,
): FieldErrors<T> {
  const errors: FieldErrors<T> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as T;
    errors[field] ??= issue.message;
  }
  return errors;
}
