import type { Metadata } from "next";
import { MobileBar } from "@/components/layout/mobile-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container width="narrow" className="py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            We can’t find that page.
          </h1>
          <p className="mt-4 mb-8 text-lg text-ink-soft">
            It may have moved. Head back home or book a visit.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/book" variant="outline">
              Book a visit
            </ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
      <MobileBar />
    </>
  );
}
