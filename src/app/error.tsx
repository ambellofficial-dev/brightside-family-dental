"use client";

import { SiteHeader } from "@/components/layout/site-header";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { clinic } from "@/lib/clinic";

export default function SiteError({ retry }: { retry: () => void }) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container width="narrow" className="py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Something went wrong.
          </h1>
          <p className="mt-4 mb-8 text-lg text-ink-soft">
            Please try again. If it keeps happening, call us and we’ll help.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => retry()}>Try again</Button>
            <ButtonLink href={clinic.phoneHref} variant="outline">
              Call {clinic.phone}
            </ButtonLink>
          </div>
        </Container>
      </main>
    </>
  );
}
