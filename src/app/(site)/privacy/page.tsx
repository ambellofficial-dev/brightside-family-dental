import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Brightside Family Dental collects when you book or contact us online. We do not collect medical details on this website.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        intro="We do not collect medical details on this website. We only ask for what we need to arrange your visit."
      />
      <Container width="narrow" className="space-y-9 pt-12 pb-16">
        <Section title="What we collect">
          <p>
            When you book online, we ask for your name, email, phone number,
            the service you want, and an appointment time. The contact form also
            asks for a preferred date and an optional message.
          </p>
        </Section>
        <Section title="No medical details online">
          <p>
            Please don’t send symptoms, health history, insurance numbers, or
            other medical information through this site. We’ll collect anything
            we need privately at your visit.
          </p>
        </Section>
        <Section title="How we use it">
          <p>
            We use your details to schedule, confirm, or change your appointment
            and to answer your questions. We don’t sell them or use them for
            advertising.
          </p>
        </Section>
        <Section title="Who can see it">
          <p>
            Only signed-in clinic staff can view requests. The companies that
            host our website and database, and deliver our email, handle the
            information on our behalf.
          </p>
        </Section>
        <Section title="Cookies">
          <p>
            We don’t use advertising or tracking cookies. Staff accounts use a
            cookie to stay signed in.
          </p>
        </Section>
        <Section title="Questions or deletion requests">
          <p>
            Call us and we’ll correct or delete the details you sent online.
          </p>
          <TextLink href={clinic.phoneHref}>{clinic.phone}</TextLink>
        </Section>
        <p className="border-t border-line pt-6 text-sm text-ink-soft">
          {clinic.name} is a fictional clinic created for a website
          demonstration. Have your own policy reviewed before launching a real
          site.
        </p>
      </Container>
    </>
  );
}
