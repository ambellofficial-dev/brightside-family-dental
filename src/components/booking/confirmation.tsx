"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

export function Confirmation({
  name,
  email,
  service,
  when,
}: {
  name: string;
  email: string;
  service: string;
  when: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="mt-8 max-w-[640px] rounded-panel border border-line bg-mint p-6 sm:p-10">
      <span
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-full bg-teal text-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12.5l4.500 4.500L19 7.500" />
        </svg>
      </span>
      <h2
        ref={heading}
        tabIndex={-1}
        className="mt-5 text-3xl font-extrabold tracking-tight outline-none"
      >
        Your time is reserved.
      </h2>
      <p className="mt-2 text-lg leading-relaxed text-ink-soft">
        Thanks, {name}. Our team will confirm by phone or at{" "}
        <span className="font-semibold break-words text-ink">{email}</span>.
      </p>
      <dl className="my-6 grid gap-4 rounded-card bg-white p-6">
        {[
          ["Service", service],
          ["When", when],
          ["Where", `${clinic.street}, ${clinic.cityLine}`],
        ].map(([term, detail]) => (
          <div key={term}>
            <dt className="text-sm text-ink-soft">{term}</dt>
            <dd className="font-bold">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-6 text-ink-soft">
        Need to change it? Call{" "}
        <a
          href={clinic.phoneHref}
          className="inline-flex min-h-11 items-center font-bold text-teal-dark underline"
        >
          {clinic.phone}
        </a>
        .
      </p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
