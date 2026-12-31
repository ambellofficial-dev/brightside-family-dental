/** Single source of truth for clinic details. Edit here to re-brand the demo. */
export const clinic = {
  name: "Brightside Family Dental",
  description:
    "Gentle, modern dental care for the whole family in Austin, TX. Same-week appointments, most insurance accepted, and easy online booking.",
  tagline: "Gentle, modern dentistry for every age.",
  phone: "(512) 555-0142",
  phoneHref: "tel:+15125550142",
  street: "2140 Brightside Lane, Suite 100",
  cityLine: "Austin, TX 78704",
  hours: {
    weekdays: "Mon–Fri 8am–5pm",
    saturday: "Sat 9am–1pm",
    sunday: "Sun closed",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Insurance & Pricing", href: "/insurance" },
  { label: "Contact", href: "/contact" },
];

/** The booking page uses a shorter menu to keep people focused on the form. */
export const bookingNav: NavItem[] = mainNav.filter((item) =>
  ["/", "/services", "/contact"].includes(item.href),
);
