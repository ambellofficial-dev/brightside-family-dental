import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { mainNav, type NavItem } from "@/lib/clinic";
import { Logo } from "./logo";
import { DesktopNav, MobileNav } from "./nav";

export function SiteHeader({ items = mainNav }: { items?: NavItem[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container
        width="wide"
        className="flex min-h-18 items-center justify-between gap-4"
      >
        <Logo />
        <div className="flex items-center gap-3">
          <DesktopNav items={items} />
          {/* On phones the sticky bottom bar carries the Book button. */}
          <ButtonLink href="/book" className="max-sm:hidden">
            Book Now
          </ButtonLink>
          <MobileNav items={items} />
        </div>
      </Container>
    </header>
  );
}
