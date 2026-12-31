import "server-only";
import { Resend } from "resend";
import { clinic } from "./clinic";
import { serviceLabel, type ServiceSlug } from "./services";

type ContactEmail = {
  name: string;
  email: string;
  phone: string;
  service: ServiceSlug;
  preferredDate: string;
  message: string;
};

/**
 * Tells the clinic about a new contact message. Never throws: the message is
 * already saved on the dashboard, so a failed email is only logged.
 */
export async function sendContactEmail(request: ContactEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey || !to) {
    console.warn(
      "Contact email skipped: set RESEND_API_KEY and CONTACT_EMAIL_TO. See .env.example.",
    );
    return;
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      // Resend's shared sender only delivers to the address that owns the account.
      from:
        process.env.CONTACT_EMAIL_FROM ||
        `${clinic.name} <onboarding@resend.dev>`,
      to,
      replyTo: request.email,
      subject: `New website message from ${request.name.replace(/\s+/g, " ")}`,
      text: [
        `Name: ${request.name}`,
        `Email: ${request.email}`,
        `Phone: ${request.phone}`,
        `Service: ${serviceLabel(request.service)}`,
        `Preferred date: ${request.preferredDate}`,
        "",
        request.message || "(No message)",
        "",
        "Reply to this email to answer the sender. This message is also on the staff dashboard.",
      ].join("\n"),
    });
    if (error) console.error("Contact email failed:", error.name, error.message);
  } catch (error) {
    console.error("Contact email failed:", error);
  }
}
