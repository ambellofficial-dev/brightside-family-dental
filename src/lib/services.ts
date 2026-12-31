import { clinic } from "./clinic";

export const services = [
  {
    slug: "cleaning",
    title: "Cleanings & Exams",
    formLabel: "Cleaning & exam",
    summary: "Routine checkups that keep small issues from becoming big ones.",
    details:
      "Professional cleaning, X-rays when needed, and a full exam to catch problems early. Recommended every six months.",
    cta: { label: "Book a cleaning", href: "/book?service=cleaning" },
  },
  {
    slug: "whitening",
    title: "Teeth Whitening",
    formLabel: "Whitening",
    summary:
      "Safe, professional whitening for a brighter smile in a single visit.",
    details:
      "In-office whitening that brightens your smile in about an hour, plus take-home options.",
    cta: { label: "Book whitening", href: "/book?service=whitening" },
  },
  {
    slug: "invisalign",
    title: "Invisalign & Braces",
    formLabel: "Invisalign consult",
    summary:
      "Straighter teeth with clear aligners or traditional braces for all ages.",
    details:
      "Clear aligners or traditional braces for teens and adults, starting with a free consultation.",
    cta: { label: "Start a consult", href: "/book?service=invisalign" },
  },
  {
    slug: "emergency",
    title: "Emergency Care",
    formLabel: "Emergency",
    summary: "Toothache or a chipped tooth? Call us for a same-day visit.",
    details:
      "Severe toothache, chipped or knocked-out tooth? Call us and we will fit you in the same day.",
    cta: { label: `Call ${clinic.phone}`, href: clinic.phoneHref },
  },
  {
    slug: "kids",
    title: "Kids’ Dentistry",
    formLabel: "Kids’ visit",
    summary: "Gentle first visits in a relaxed, friendly setting.",
    details:
      "Gentle first visits, sealants, and fluoride treatments in a relaxed, friendly setting.",
    cta: { label: "Book for your child", href: "/book?service=kids" },
  },
  {
    slug: "restorations",
    title: "Fillings & Crowns",
    formLabel: "Fillings & crowns",
    summary: "Natural-looking restorations that protect damaged teeth.",
    details:
      "Natural-looking, tooth-colored restorations that protect and repair damaged teeth.",
    cta: { label: "Ask about restorations", href: "/contact?service=restorations" },
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceSlugs = services.map((service) => service.slug);

export function isServiceSlug(value: unknown): value is ServiceSlug {
  return serviceSlugs.some((slug) => slug === value);
}

export function serviceLabel(slug: ServiceSlug): string {
  return services.find((service) => service.slug === slug)!.formLabel;
}
