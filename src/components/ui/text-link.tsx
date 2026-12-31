import Link from "next/link";
import type { ReactNode } from "react";

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const classes =
    "inline-flex min-h-11 items-center font-bold text-teal hover:text-teal-dark hover:underline";
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
