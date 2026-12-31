import type { Metadata } from "next";
import { Suspense } from "react";
import { MapIllustration } from "@/components/illustrations";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { clinic } from "@/lib/clinic";
import { isServiceSlug } from "@/lib/services";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Request an appointment at Brightside Family Dental in Austin, TX, or call ${clinic.phone}. Open Monday to Saturday.`,
};

function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading the form…</span>
      <div className="h-160 rounded-panel bg-mint motion-safe:animate-pulse" />
    </div>
  );
}

async function Form({
  searchParams,
}: Pick<PageProps<"/contact">, "searchParams">) {
  const { service } = await searchParams;
  const initialService = isServiceSlug(service) ? service : undefined;
  return <ContactForm key={initialService} initialService={initialService} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero
        title="Request an appointment"
        intro="Tell us what you need and we’ll confirm by phone or email, usually within one business day."
      />
      <Container className="grid gap-12 pt-12 pb-16 lg:grid-cols-2 lg:gap-10">
        <Suspense fallback={<Loading />}>
          <Form searchParams={searchParams} />
        </Suspense>
        <div>
          <MapIllustration
            label={`Illustrated map showing ${clinic.name}`}
          />
          <div className="mt-5 leading-[1.75]">
            <h2 className="font-bold">{clinic.name}</h2>
            <address className="not-italic">
              {clinic.street}, {clinic.cityLine}
            </address>
            <TextLink href={clinic.phoneHref}>{clinic.phone}</TextLink>
            <p>
              {clinic.hours.weekdays} · {clinic.hours.saturday} ·{" "}
              {clinic.hours.sunday}
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
