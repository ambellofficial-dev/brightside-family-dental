import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getAvailability, type BookingDay } from "@/lib/availability";
import { clinic } from "@/lib/clinic";
import { isServiceSlug } from "@/lib/services";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Book a dental visit in Austin, TX in under a minute. Pick a service, choose an open time, and we’ll confirm by phone or email.",
};

function Loading() {
  return (
    <div role="status" className="mt-8 grid gap-10 lg:grid-cols-2">
      <span className="sr-only">Loading available times…</span>
      <div className="h-96 rounded-panel bg-mint motion-safe:animate-pulse" />
      <div className="h-96 rounded-panel bg-mint motion-safe:animate-pulse" />
    </div>
  );
}

function Unavailable() {
  return (
    <div className="mt-8 max-w-[640px] rounded-panel border border-line bg-mint p-7">
      <h2 className="text-xl font-bold">Online booking is unavailable</h2>
      <p className="mt-2 mb-5 leading-relaxed text-ink-soft">
        We can’t load open times right now. Please try again in a few minutes,
        or call us and we’ll book you in.
      </p>
      <ButtonLink href={clinic.phoneHref}>Call {clinic.phone}</ButtonLink>
    </div>
  );
}

async function Booking({
  searchParams,
}: Pick<PageProps<"/book">, "searchParams">) {
  await connection();
  const { service } = await searchParams;

  let days: BookingDay[];
  try {
    days = await getAvailability();
  } catch (error) {
    console.error(error);
    return <Unavailable />;
  }

  return (
    <BookingFlow
      initialDays={days}
      initialService={isServiceSlug(service) ? service : undefined}
    />
  );
}

export default function BookPage({ searchParams }: PageProps<"/book">) {
  return (
    <Container width="medium" className="pt-10 pb-20">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
        Book your visit
      </h1>
      <Suspense fallback={<Loading />}>
        <Booking searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
