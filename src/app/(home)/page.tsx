import { HeroIllustration, TeamIllustration } from "@/components/illustrations";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { clinic } from "@/lib/clinic";
import { services } from "@/lib/services";

const trustPoints = [
  "Accepting new patients",
  "Most insurance accepted",
  "Same-day emergency visits",
  "Kids welcome",
];

const reviews = [
  {
    quote:
      "I used to dread the dentist. Here, everything was explained and I never felt rushed.",
    name: "Jessica R.",
  },
  {
    quote:
      "They got my son in the same day for a chipped tooth. Kind, fast, and great with kids.",
    name: "Marcus T.",
  },
  {
    quote:
      "Booking was easy and the pricing was clear before any work started. Highly recommend.",
    name: "Priya S.",
  },
];

const h2 = "text-3xl leading-[1.1] font-extrabold tracking-tight sm:text-[44px]";
const eyebrow = "mb-2 text-sm font-bold tracking-widest text-teal uppercase";

export default function HomePage() {
  return (
    <>
      <section className="bg-mint py-12 sm:py-20 lg:py-23">
        <Container
          width="wide"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div>
            <p className="inline-block rounded-full border border-line bg-white px-4 py-1.5 text-sm font-semibold text-teal-dark">
              Now accepting new patients in Austin, TX
            </p>
            <h1 className="mt-5 text-[40px] leading-[1.06] font-extrabold tracking-tight sm:text-6xl">
              Gentle dental care for the whole family.
            </h1>
            <p className="mt-5 max-w-[600px] text-lg leading-relaxed text-ink-soft">
              From first checkups to Invisalign, our friendly team makes every
              visit calm, clear, and comfortable. Same-week appointments
              available.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/book" size="lg">
                Book an Appointment
              </ButtonLink>
              <ButtonLink href={clinic.phoneHref} size="lg" variant="outline">
                Call {clinic.phone}
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[325/193] overflow-hidden rounded-panel bg-linear-to-br from-mint-deep to-mint-selected">
            <HeroIllustration />
            <div className="absolute bottom-4 left-4 rounded-card bg-white px-5 py-3.5 shadow-float sm:bottom-6 sm:left-6 sm:px-6 sm:py-4">
              <p className="text-xs text-ink-soft sm:text-sm">Office hours</p>
              <p className="text-sm font-bold sm:text-lg">
                {clinic.hours.weekdays} · {clinic.hours.saturday}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Why patients choose us" className="border-b border-line">
        <Container>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3 py-6 text-center text-[15px] font-semibold text-ink-soft md:flex md:justify-center md:gap-10">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <p className={eyebrow}>Our services</p>
          <h2 className={`${h2} max-w-[600px]`}>
            Everything your smile needs, under one roof.
          </h2>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map(({ slug, title, summary, cta }) => (
              <Card key={slug}>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 mb-1 text-[15px] leading-relaxed text-ink-soft">
                  {summary}
                </p>
                {slug === "whitening" ? (
                  <TextLink href="/services#whitening">
                    Learn more
                    <span className="sr-only">&nbsp;about teeth whitening</span>
                  </TextLink>
                ) : (
                  <TextLink href={cta.href}>{cta.label}</TextLink>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mint py-16 sm:py-20">
        <Container
          width="wide"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <TeamIllustration />
          <div>
            <p className={eyebrow}>Meet your dentist</p>
            <h2 className={h2}>Dr. Maya Collins, DDS</h2>
            <p className="mt-4 mb-2 max-w-[520px] text-lg leading-relaxed text-ink-soft">
              Dr. Collins and her team believe good dentistry starts with
              listening. Expect clear explanations, upfront pricing, and no
              judgment.
            </p>
            <TextLink href="/about">Meet the full team</TextLink>
          </div>
        </Container>
      </section>

      <section id="reviews" className="py-16 sm:py-20">
        <Container>
          <h2 className={h2}>What patients say</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {reviews.map(({ quote, name }) => (
              <Card key={name} tone="mint">
                <figure>
                  <blockquote className="leading-relaxed">
                    <p>{quote}</p>
                  </blockquote>
                  <figcaption className="mt-3 text-sm font-bold text-teal-dark">
                    {name}
                  </figcaption>
                </figure>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container width="wide">
          <div className="on-dark flex flex-col items-start justify-between gap-7 rounded-panel bg-teal px-6 py-12 text-white sm:px-16 sm:py-16 md:flex-row md:items-center">
            <div>
              <h2 className={h2}>Ready for a healthier smile?</h2>
              <p className="mt-2 max-w-[560px] text-lg leading-relaxed">
                Request an appointment online in under a minute. We’ll confirm
                by phone or email.
              </p>
            </div>
            <ButtonLink
              href="/book"
              size="lg"
              variant="inverse"
              className="shrink-0"
            >
              Request Appointment
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
