"use client";

import { useState, useTransition } from "react";
import { setContactHandled, type ActionResult } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import type { ContactRequest } from "@/lib/dashboard";
import { clinicTime, formatDay, formatWeekday } from "@/lib/dates";
import { serviceLabel } from "@/lib/services";

function preferredDay(isoDate: string) {
  const midday = clinicTime(isoDate, 12 * 60);
  return `${formatWeekday(midday)} ${formatDay(midday)}`;
}

export function ContactList({ requests }: { requests: ContactRequest[] }) {
  const [result, setResult] = useState<ActionResult>();
  const [pending, startTransition] = useTransition();

  if (requests.length === 0) {
    return (
      <p className="px-6 py-12 text-center text-ink-soft">No messages yet.</p>
    );
  }

  return (
    <>
      <p
        role="status"
        className={`border-b border-line px-5 py-3 font-semibold empty:hidden sm:px-6 ${result?.ok ? "text-teal-dark" : "text-red-700"}`}
      >
        {result?.message}
      </p>
      <ul className="divide-y divide-line">
        {requests.map((request) => (
          <li
            key={request.id}
            className="flex flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:px-6"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">{request.name}</h3>
                {request.handled && (
                  <span className="rounded-full bg-line px-3 py-1 text-sm font-bold">
                    Handled
                  </span>
                )}
              </div>
              <p className="text-sm break-words text-ink-soft">
                {request.phone} · {request.email}
              </p>
              <p className="mt-1">
                {serviceLabel(request.service)}, prefers{" "}
                {preferredDay(request.preferred_date)}
              </p>
              {request.message && (
                <p className="mt-1 max-w-[70ch] break-words whitespace-pre-line text-ink-soft">
                  {request.message}
                </p>
              )}
            </div>
            <Button
              size="sm"
              variant="quiet"
              className="shrink-0"
              disabled={pending}
              aria-label={`${request.handled ? "Reopen" : "Mark handled"}: ${request.name}`}
              onClick={() =>
                startTransition(async () =>
                  setResult(
                    await setContactHandled(request.id, !request.handled),
                  ),
                )
              }
            >
              {request.handled ? "Reopen" : "Mark handled"}
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
