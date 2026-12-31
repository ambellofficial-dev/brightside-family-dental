import type { ReactNode } from "react";

const widths = {
  /** Header, footer and full-width panels */
  wide: "max-w-[1320px]",
  /** Default page content */
  content: "max-w-[1200px]",
  /** Booking and dashboard */
  medium: "max-w-[1100px]",
  /** Pricing and long-form text */
  narrow: "max-w-[880px]",
};

export function Container({
  width = "content",
  className = "",
  children,
}: {
  width?: keyof typeof widths;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${widths[width]} ${className}`}>
      {children}
    </div>
  );
}
