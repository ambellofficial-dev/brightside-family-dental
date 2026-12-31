"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  bookAppointment,
  type BookingState,
} from "@/app/(booking)/book/actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { TrapField } from "@/components/ui/trap-field";
import type { BookingDay } from "@/lib/availability";
import { clinic } from "@/lib/clinic";
import { serviceLabel, services, type ServiceSlug } from "@/lib/services";
import { Confirmation } from "./confirmation";
import { Option } from "./option";
import { findSelection, Group, isOpen, SlotPicker } from "./slot-picker";
import { Steps } from "./steps";

const initialState: BookingState = { status: "idle" };

export function BookingFlow({
  initialDays,
  initialService,
}: {
  initialDays: BookingDay[];
  initialService?: ServiceSlug;
}) {
  const [state, action, pending] = useActionState(
    bookAppointment,
    initialState,
  );
  // A conflict returns fresh availability, so the taken slot greys out immediately.
  const days = state.status === "conflict" ? state.days : initialDays;

  const [service, setService] = useState(initialService);
  const [date, setDate] = useState(() => initialDays.find(isOpen)?.date);
  const [startsAt, setStartsAt] = useState<string>();
  const form = useRef<HTMLFormElement>(null);

  // Looked up in the current list, so a slot that has gone is never submitted again.
  const { day, slot } = findSelection(days, date, startsAt);
  const errors = state.status === "invalid" ? state.errors : {};
  const serviceError = service ? undefined : errors.service;
  const timeError = slot ? undefined : errors.startsAt;
  const step = !service ? 1 : !slot ? 2 : 3;

  useEffect(() => {
    if (state.status === "invalid") {
      const first = (["service", "startsAt", "name", "email", "phone"] as const)
        .find((field) => state.errors[field]);
      form.current
        ?.querySelector<HTMLElement>(`[name="${first}"]:not(:disabled)`)
        ?.focus();
    }
    if (state.status === "conflict") {
      form.current
        ?.querySelector<HTMLElement>('[name="startsAt"]:not(:disabled)')
        ?.focus();
    }
  }, [state]);

  if (state.status === "success") return <Confirmation {...state.booking} />;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <>
      <Steps current={step} />
      <form
        ref={form}
        action={action}
        onSubmit={handleSubmit}
        noValidate
        className="relative mt-8 grid items-start gap-10 lg:grid-cols-2"
      >
        <TrapField />
        <div className="space-y-9">
          <Group legend="Service" error={serviceError}>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {services.map(({ slug, formLabel }) => (
                <Option
                  key={slug}
                  name="service"
                  value={slug}
                  checked={service === slug}
                  onChange={() => setService(slug)}
                >
                  {formLabel}
                </Option>
              ))}
            </div>
          </Group>

          <SlotPicker
            days={days}
            date={date}
            startsAt={startsAt}
            onDateChange={setDate}
            onTimeChange={setStartsAt}
            error={timeError}
            notice={
              state.status === "conflict" && !slot ? state.message : undefined
            }
          />
        </div>

        <div className="rounded-panel border border-line bg-mint p-6 sm:p-7 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Your appointment</h2>
          <div aria-live="polite" className="mt-3 mb-5 leading-relaxed">
            <p className="text-ink-soft">
              {service ? serviceLabel(service) : "Choose a service"}
            </p>
            <p className="font-bold">
              {day && slot
                ? `${day.weekday}, ${day.label} at ${slot.label}`
                : "Choose a time"}
            </p>
            <p className="text-ink-soft">{clinic.name}, Austin, TX</p>
          </div>
          <div className="space-y-4">
            <TextField
              id="name"
              name="name"
              label="Full name"
              autoComplete="name"
              required
              error={errors.name}
            />
            <TextField
              id="email"
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              required
              error={errors.email}
            />
            <TextField
              id="phone"
              name="phone"
              type="tel"
              label="Phone"
              autoComplete="tel"
              required
              error={errors.phone}
            />
            <p role="status" className="font-semibold text-red-700 empty:hidden">
              {!pending &&
              (state.status === "invalid" || state.status === "error")
                ? state.message
                : ""}
            </p>
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={pending}
            >
              {pending ? "Booking your visit…" : "Confirm appointment"}
            </Button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            No medical details needed here. We’ll confirm by phone or email.
          </p>
        </div>
      </form>
    </>
  );
}
