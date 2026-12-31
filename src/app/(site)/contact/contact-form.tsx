"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { TrapField } from "@/components/ui/trap-field";
import { services, type ServiceSlug } from "@/lib/services";
import { sendContactRequest, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

export function ContactForm({
  initialService,
}: {
  initialService?: ServiceSlug;
}) {
  const [state, action, pending] = useActionState(
    sendContactRequest,
    initialState,
  );
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};

  useEffect(() => {
    if (state.status === "invalid") {
      form.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
    if (state.status === "success") success.current?.focus();
  }, [state]);

  // Submitting through a transition keeps what the person typed if there is an error.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  if (state.status === "success") {
    return (
      <div ref={success} tabIndex={-1} className="rounded-card bg-mint p-7">
        <h2 className="text-2xl font-extrabold">Request received</h2>
        <p className="mt-2 leading-relaxed text-ink-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      action={action}
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-5"
    >
      <TrapField />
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
      <SelectField
        id="service"
        name="service"
        label="Service"
        defaultValue={initialService}
        error={errors.service}
      >
        {services.map(({ slug, formLabel }) => (
          <option key={slug} value={slug}>
            {formLabel}
          </option>
        ))}
      </SelectField>
      <TextField
        id="preferredDate"
        name="preferredDate"
        type="date"
        label="Preferred date"
        required
        error={errors.preferredDate}
      />
      <TextAreaField
        id="message"
        name="message"
        label="Message (optional)"
        maxLength={1000}
        error={errors.message}
      />
      <p
        role="status"
        className="font-semibold text-red-700 empty:hidden"
      >
        {pending ? "" : state.message}
      </p>
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Send request"}
      </Button>
      <p className="text-sm leading-relaxed text-ink-soft">
        Please don’t include medical details in this form. We’ll collect those
        privately at your visit.
      </p>
    </form>
  );
}
