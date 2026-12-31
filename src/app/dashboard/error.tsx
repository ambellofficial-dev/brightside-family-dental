"use client";

import { Container } from "@/components/ui/container";

export default function DashboardError() {
  return (
    <main id="main">
      <Container width="narrow" className="py-20">
        <h1 className="text-3xl font-extrabold tracking-tight">
          The dashboard didn’t load
        </h1>
        <p className="mt-2 mb-6 text-ink-soft">
          We couldn’t reach the appointment records. Nothing was changed.
        </p>
        <a
          href="/dashboard"
          className="inline-flex min-h-11 items-center rounded-full bg-teal px-6 font-bold text-white hover:bg-teal-dark"
        >
          Try again
        </a>
      </Container>
    </main>
  );
}
