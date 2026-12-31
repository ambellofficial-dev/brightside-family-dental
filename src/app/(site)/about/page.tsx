import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "About Our Team",
  description:
    "Meet the dentists at Brightside Family Dental in Austin, TX: Dr. Maya Collins, Dr. Daniel Reyes, and Dr. Amelia Park.",
};

const values = [
  {
    title: "Clear communication",
    text: "We explain every option and cost before we begin.",
  },
  {
    title: "Comfort first",
    text: "Gentle techniques and a calm office, especially for nervous patients.",
  },
  {
    title: "Care for every age",
    text: "One practice for kids, parents, and grandparents.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Dentistry built around people."
        intro="Dr. Maya Collins opened Brightside in 2014 to give Austin families one unhurried place for all their dental care. Today three dentists look after toddlers, grandparents, and everyone in between."
      />
      <Container className="pt-14 pb-16">
        <h2 className="text-3xl font-extrabold tracking-tight">
          Meet the team
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {team.map(({ initials, name, role, bio }) => (
            <Card key={name}>
              <Avatar initials={initials} />
              <h3 className="mt-3 text-xl font-bold">{name}</h3>
              <p className="mt-1.5 text-sm font-semibold text-teal-dark">
                {role}
              </p>
              <p className="mt-2 leading-relaxed text-ink-soft">{bio}</p>
            </Card>
          ))}
        </div>
        <h2 className="sr-only">Our values</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map(({ title, text }) => (
            <Card key={title} tone="mint">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}
