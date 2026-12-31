import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { clinic } from "@/lib/clinic";

const linkClass = "inline-flex min-h-11 items-center hover:underline";

function PhoneLink() {
  return (
    <a href={clinic.phoneHref} className={`${linkClass} font-bold text-white`}>
      {clinic.phone}
    </a>
  );
}

function PrivacyLink() {
  return (
    <Link href="/privacy" className={linkClass}>
      Privacy Policy
    </Link>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 font-bold text-white">{title}</h2>
      {children}
    </div>
  );
}

/** `full` is the four-column home page footer; `compact` is used everywhere else. */
export function SiteFooter({
  variant = "compact",
}: {
  variant?: "full" | "compact";
}) {
  return (
    <footer className="on-dark mt-auto bg-ink pb-[calc(5rem+env(safe-area-inset-bottom))] text-[15px] leading-relaxed text-mint-deep sm:pb-0">
      {variant === "full" ? (
        <Container
          width="wide"
          className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="mb-2 text-lg font-extrabold text-white">
              {clinic.name}
            </p>
            <p className="max-w-64">{clinic.tagline}</p>
          </div>
          <Column title="Visit us">
            <address className="not-italic">
              {clinic.street}
              <br />
              {clinic.cityLine}
            </address>
          </Column>
          <Column title="Hours">
            <p>{clinic.hours.weekdays}</p>
            <p>{clinic.hours.saturday}</p>
            <p>{clinic.hours.sunday}</p>
          </Column>
          <Column title="Contact">
            <div className="-mt-2 flex flex-col items-start">
              <PhoneLink />
              <PrivacyLink />
            </div>
          </Column>
        </Container>
      ) : (
        <Container
          width="wide"
          className="flex flex-col gap-4 py-10 md:flex-row md:items-start md:justify-between"
        >
          <div>
            <p className="text-lg font-extrabold text-white">{clinic.name}</p>
            <address className="not-italic">
              {clinic.street}, {clinic.cityLine}
            </address>
          </div>
          <p>
            {clinic.hours.weekdays} · {clinic.hours.saturday}
          </p>
          <div className="flex items-center gap-2 md:-mt-2.5">
            <PhoneLink />
            <span aria-hidden="true">·</span>
            <PrivacyLink />
          </div>
        </Container>
      )}
    </footer>
  );
}
