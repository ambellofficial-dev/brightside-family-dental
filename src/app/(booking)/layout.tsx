import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { bookingNav } from "@/lib/clinic";

export default function BookingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader items={bookingNav} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </>
  );
}
