"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireStaff } from "@/lib/auth";
import { getAvailability } from "@/lib/availability";
import { formatSlot } from "@/lib/dates";
import type { AppointmentStatus } from "@/lib/supabase/types";

export type ActionResult = { ok: boolean; message: string };

// Which statuses each action may start from, so an outdated page cannot undo newer work.
const transitions = {
  confirm: { from: ["new"], to: "confirmed", done: "Appointment confirmed." },
  complete: {
    from: ["confirmed"],
    to: "completed",
    done: "Appointment marked completed.",
  },
  cancel: {
    from: ["new", "confirmed"],
    to: "cancelled",
    done: "Appointment cancelled. Its time is open again.",
  },
} satisfies Record<
  string,
  { from: AppointmentStatus[]; to: AppointmentStatus; done: string }
>;

export type StatusAction = keyof typeof transitions;

const id = z.uuid();
const failed: ActionResult = {
  ok: false,
  message: "That didn’t save. Please try again.",
};
const outdated: ActionResult = {
  ok: false,
  message: "Someone else already changed this appointment. The list is now up to date.",
};

export async function changeStatus(
  appointmentId: string,
  action: StatusAction,
): Promise<ActionResult> {
  const { supabase } = await requireStaff();
  const input = z
    .object({ id, action: z.enum(["confirm", "complete", "cancel"]) })
    .safeParse({ id: appointmentId, action });
  if (!input.success) return failed;

  const { from, to, done } = transitions[input.data.action];
  const { data, error } = await supabase
    .from("appointments")
    .update({ status: to })
    .eq("id", input.data.id)
    .in("status", from)
    .select("id");
  if (error) {
    console.error("Status change failed:", error);
    return failed;
  }
  refresh();
  return data.length > 0 ? { ok: true, message: done } : outdated;
}

export async function reschedule(
  appointmentId: string,
  startsAt: string,
): Promise<ActionResult> {
  const { supabase } = await requireStaff();
  const input = z
    .object({ id, startsAt: z.iso.datetime() })
    .safeParse({ id: appointmentId, startsAt });
  if (!input.success) return { ok: false, message: "Choose a new time." };

  const taken: ActionResult = {
    ok: false,
    message: "That time was just taken. Please pick another.",
  };
  try {
    const slot = (await getAvailability())
      .flatMap((day) => day.slots)
      .find((candidate) => candidate.startsAt === input.data.startsAt);
    if (!slot || slot.taken) {
      refresh();
      return taken;
    }

    const { data, error } = await supabase
      .from("appointments")
      .update({ starts_at: input.data.startsAt })
      .eq("id", input.data.id)
      .in("status", ["new", "confirmed"])
      .select("name");
    if (error?.code === "23505") {
      refresh();
      return taken;
    }
    if (error) throw new Error(`${error.code}: ${error.message}`);
    refresh();
    return data.length > 0
      ? {
          ok: true,
          message: `${data[0].name} moved to ${formatSlot(new Date(input.data.startsAt))}.`,
        }
      : outdated;
  } catch (error) {
    console.error("Reschedule failed:", error);
    return failed;
  }
}

export async function setContactHandled(
  requestId: string,
  handled: boolean,
): Promise<ActionResult> {
  const { supabase } = await requireStaff();
  const input = z
    .object({ id, handled: z.boolean() })
    .safeParse({ id: requestId, handled });
  if (!input.success) return failed;

  const { error } = await supabase
    .from("contact_requests")
    .update({ handled: input.data.handled })
    .eq("id", input.data.id);
  if (error) {
    console.error("Contact request update failed:", error);
    return failed;
  }
  refresh();
  return {
    ok: true,
    message: input.data.handled
      ? "Message marked as handled."
      : "Message reopened.",
  };
}
