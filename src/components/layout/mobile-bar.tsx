import { ButtonLink } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

/** Phone-only bar. SiteFooter reserves matching bottom padding so nothing is hidden. */
export function MobileBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:hidden"
    >
      <ButtonLink
        href={clinic.phoneHref}
        variant="outline"
        className="flex-1"
        aria-label={`Call ${clinic.phone}`}
      >
        Call
      </ButtonLink>
      <ButtonLink href="/book" className="flex-1">
        Book
      </ButtonLink>
    </div>
  );
}
