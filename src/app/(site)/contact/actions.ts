"use server";

import { after } from "next/server";
import { clinic } from "@/lib/clinic";
import { sendContactEmail } from "@/lib/email";
import { isTrapped, RATE_LIMITED } from "@/lib/spam";
import { createPublicClient } from "@/lib/supabase/public";
import { contactSchema, fieldErrors, type FieldErrors } from "@/lib/validation";

export type ContactField = keyof typeof contactSchema.shape;

export type ContactState = {
  status: "idle" | "invalid" | "error" | "success";
  message?: string;
  errors?: FieldErrors<ContactField>;
};

export async function sendContactRequest(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "invalid",
      message: "Please check the highlighted fields.",
      errors: fieldErrors<ContactField>(parsed.error),
    };
  }

  const failed: ContactState = {
    status: "error",
    message: `We couldn’t send your request. Please try again or call ${clinic.phone}.`,
  };
  if (isTrapped(formData)) return failed;

  const { preferredDate, ...request } = parsed.data;
  try {
    const { error } = await createPublicClient()
      .from("contact_requests")
      .insert({ ...request, preferred_date: preferredDate });
    if (error?.code === RATE_LIMITED) {
      return {
        status: "error",
        message: `Too many requests right now. Please try again later or call ${clinic.phone}.`,
      };
    }
    if (error) throw new Error(`${error.code}: ${error.message}`);
  } catch (error) {
    console.error("Contact request failed:", error);
    return failed;
  }

  // Sent after the response, so a slow or failed email never holds up the visitor.
  after(() => sendContactEmail(parsed.data));

  return {
    status: "success",
    message: `Thanks, ${request.name}. We’ll confirm by phone or email, usually within one business day.`,
  };
}
