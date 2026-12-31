import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Cleanings, whitening, Invisalign and braces, emergency care, kids’ dentistry, fillings and crowns at Brightside Family Dental in Austin, TX.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our services"
        intro="Care for every age, with clear explanations and upfront pricing before any treatment begins."
      />
      <Container className="grid gap-5 pt-12 pb-20 sm:grid-cols-2 sm:pb-28 lg:grid-cols-3">
        {services.map(({ slug, title, details, cta }) => (
          <section key={slug} id={slug} aria-labelledby={`${slug}-title`}>
            <Card className="h-full">
              <h2 id={`${slug}-title`} className="text-[22px] font-bold">
                {title}
              </h2>
              <p className="mt-2 mb-1 leading-relaxed text-ink-soft">
                {details}
              </p>
              <TextLink href={cta.href}>{cta.label}</TextLink>
            </Card>
          </section>
        ))}
      </Container>
    </>
  );
}
