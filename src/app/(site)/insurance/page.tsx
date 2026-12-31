import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Insurance & Pricing",
  description:
    "See the dental insurance plans we accept, sample price ranges without insurance, and flexible financing at Brightside Family Dental in Austin, TX.",
};

const insurers = [
  "Delta Dental",
  "Cigna",
  "Aetna",
  "MetLife",
  "Guardian",
  "United Concordia",
];

const prices = [
  ["Cleaning & exam", "$120–$200"],
  ["Teeth whitening", "$350–$500"],
  ["Invisalign treatment", "$3,500–$6,000"],
  ["Emergency exam", "$95–$150"],
  ["Children’s cleaning", "$90–$140"],
];

const h2 = "text-2xl font-extrabold tracking-tight sm:text-3xl";

export default function InsurancePage() {
  return (
    <>
      <PageHero
        title="Insurance & pricing"
        intro="No surprises. We verify your benefits and give you an estimate before treatment."
      />
      <Container width="narrow" className="pt-13 pb-16">
        <section>
          <h2 className={h2}>Insurance we accept</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {insurers.map((name) => (
              <li
                key={name}
                className="rounded-full border border-line px-5 py-2.5 font-semibold"
              >
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] text-ink-soft">
            Don’t see your plan? Call us and we’ll check your coverage.
          </p>
        </section>

        <section className="mt-13">
          <h2 className={h2}>Sample price ranges (without insurance)</h2>
          <p className="mt-1.5 text-[15px] text-ink-soft">
            Sample figures only. Your written estimate depends on your exam.
          </p>
          <dl className="mt-3">
            {prices.map(([service, range]) => (
              <div
                key={service}
                className="flex items-center justify-between gap-4 border-b border-line py-4.5"
              >
                <dt>{service}</dt>
                <dd className="font-bold whitespace-nowrap">{range}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-card bg-mint p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Flexible financing</h2>
            <p className="mt-1.5 max-w-[540px] leading-relaxed text-ink-soft">
              Spread the cost of larger treatments into monthly payments. We’ll
              go over the terms with you before you decide.
            </p>
          </div>
          <ButtonLink href="/contact" className="shrink-0">
            Ask about financing
          </ButtonLink>
        </section>
      </Container>
    </>
  );
}
