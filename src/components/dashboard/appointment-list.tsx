"use client";

import { useRef, useState, useTransition } from "react";
import {
  changeStatus,
  reschedule,
  type ActionResult,
  type StatusAction,
} from "@/app/dashboard/actions";
import {
  findSelection,
  isOpen,
  SlotPicker,
} from "@/components/booking/slot-picker";
import { Button } from "@/components/ui/button";
import type { BookingDay } from "@/lib/availability";
import type { Appointment } from "@/lib/dashboard";
import { formatDay, formatSlot, formatTime, formatWeekday } from "@/lib/dates";
import { serviceLabel } from "@/lib/services";
import { Dialog } from "./dialog";
import { StatusBadge } from "./status-badge";

function when(startsAt: string) {
  const date = new Date(startsAt);
  return `${formatWeekday(date)} ${formatDay(date)}, ${formatTime(date)}`;
}

function RescheduleDialog({
  appointment,
  days,
  onClose,
  onDone,
}: {
  appointment: Appointment;
  days: BookingDay[];
  onClose: () => void;
  onDone: (result: ActionResult) => void;
}) {
  const [date, setDate] = useState(() => days.find(isOpen)?.date);
  const [startsAt, setStartsAt] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [pending, startTransition] = useTransition();
  const { slot } = findSelection(days, date, startsAt);

  function save() {
    if (!slot) {
      setNotice("Choose a new time.");
      return;
    }
    startTransition(async () => {
      const result = await reschedule(appointment.id, slot.startsAt);
      if (result.ok) onDone(result);
      else setNotice(result.message);
    });
  }

  return (
    <Dialog title="Reschedule" onClose={onClose} className="max-w-2xl">
      <p className="mt-1 mb-6 text-ink-soft">
        {appointment.name}, {serviceLabel(appointment.service)}. Currently{" "}
        {formatSlot(new Date(appointment.starts_at))}.
      </p>
      <div className="space-y-7">
        <SlotPicker
          days={days}
          date={date}
          startsAt={startsAt}
          onDateChange={setDate}
          onTimeChange={(value) => {
            setStartsAt(value);
            setNotice(undefined);
          }}
          notice={notice}
        />
      </div>
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <Button variant="quiet" onClick={onClose} disabled={pending}>
          Keep current time
        </Button>
        <Button onClick={save} disabled={pending}>
          {pending ? "Saving…" : "Save new time"}
        </Button>
      </div>
    </Dialog>
  );
}

function CancelDialog({
  appointment,
  onClose,
  onDone,
}: {
  appointment: Appointment;
  onClose: () => void;
  onDone: (result: ActionResult) => void;
}) {
  const [pending, startTransition] = useTransition();
  return (
    <Dialog title="Cancel this appointment?" onClose={onClose}>
      <p className="mt-2 mb-7 leading-relaxed text-ink-soft">
        {appointment.name}, {formatSlot(new Date(appointment.starts_at))}. This
        opens the time for someone else. It doesn’t notify the patient.
      </p>
      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="quiet" onClick={onClose} disabled={pending}>
          Keep appointment
        </Button>
        <Button
          className="bg-red-700! hover:bg-red-800!"
          disabled={pending}
          onClick={() =>
            startTransition(async () =>
              onDone(await changeStatus(appointment.id, "cancel")),
            )
          }
        >
          {pending ? "Cancelling…" : "Cancel appointment"}
        </Button>
      </div>
    </Dialog>
  );
}

export function AppointmentList({
  appointments,
  days,
}: {
  appointments: Appointment[];
  days: BookingDay[];
}) {
  const [result, setResult] = useState<ActionResult>();
  const [open, setOpen] = useState<{
    kind: "reschedule" | "cancel";
    appointment: Appointment;
  }>();
  const [busyId, setBusyId] = useState<string>();
  const [, startTransition] = useTransition();
  const message = useRef<HTMLParagraphElement>(null);

  function finish(next: ActionResult) {
    setOpen(undefined);
    setResult(next);
    // The button that was used may be gone, so give focus a sensible place to land.
    requestAnimationFrame(() => message.current?.focus());
  }

  function run(appointment: Appointment, action: StatusAction) {
    setBusyId(appointment.id);
    startTransition(async () => {
      const next = await changeStatus(appointment.id, action);
      setBusyId(undefined);
      finish(next);
    });
  }

  return (
    <>
      <p
        ref={message}
        role="status"
        tabIndex={-1}
        className={`border-b border-line px-5 py-3 font-semibold outline-none empty:hidden sm:px-6 ${result?.ok ? "text-teal-dark" : "text-red-700"}`}
      >
        {result?.message}
      </p>

      {appointments.length === 0 ? (
        <p className="px-6 py-12 text-center text-ink-soft">
          No appointments here yet.
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {appointments.map((appointment) => {
            const { id, name, email, phone, service, starts_at, status } =
              appointment;
            const busy = busyId === id;
            const active = status === "new" || status === "confirmed";
            return (
              <li
                key={id}
                className="grid items-center gap-x-4 gap-y-2 px-5 py-4 sm:grid-cols-2 sm:px-6 xl:grid-cols-[1.35fr_1fr_1.15fr_6.5rem_24rem]"
              >
                <div className="min-w-0">
                  <h3 className="font-bold">{name}</h3>
                  <p className="text-[13px] leading-5 break-words text-ink-soft">
                    {phone}
                    <br />
                    {email}
                  </p>
                </div>
                <p>{serviceLabel(service)}</p>
                <p>
                  <time dateTime={starts_at}>{when(starts_at)}</time>
                </p>
                <p>
                  <StatusBadge status={status} />
                </p>
                {active && (
                  <div className="flex flex-wrap gap-2 sm:col-span-2 xl:col-span-1">
                    <Button
                      size="sm"
                      disabled={busy}
                      aria-label={`${status === "new" ? "Confirm" : "Mark completed"}: ${name}`}
                      onClick={() =>
                        run(
                          appointment,
                          status === "new" ? "confirm" : "complete",
                        )
                      }
                    >
                      {status === "new" ? "Confirm" : "Mark completed"}
                    </Button>
                    <Button
                      size="sm"
                      variant="quiet"
                      disabled={busy}
                      aria-label={`Reschedule: ${name}`}
                      onClick={() =>
                        setOpen({ kind: "reschedule", appointment })
                      }
                    >
                      Reschedule
                    </Button>
                    <Button
                      size="sm"
                      variant="quiet"
                      disabled={busy}
                      aria-label={`Cancel: ${name}`}
                      onClick={() => setOpen({ kind: "cancel", appointment })}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {open?.kind === "reschedule" && (
        <RescheduleDialog
          appointment={open.appointment}
          days={days}
          onClose={() => setOpen(undefined)}
          onDone={finish}
        />
      )}
      {open?.kind === "cancel" && (
        <CancelDialog
          appointment={open.appointment}
          onClose={() => setOpen(undefined)}
          onDone={finish}
        />
      )}
    </>
  );
}
