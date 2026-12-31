"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/clinic";

function NavLinks({
  items,
  linkClass,
  onNavigate,
}: {
  items: NavItem[];
  linkClass: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return items.map(({ label, href }) => (
    <li key={href}>
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={pathname === href ? "page" : undefined}
        className={`flex min-h-11 items-center font-semibold hover:text-teal aria-[current=page]:text-teal ${linkClass}`}
      >
        {label}
      </Link>
    </li>
  ));
}

export function DesktopNav({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        <NavLinks items={items} linkClass="px-3 text-[15px]" />
      </ul>
    </nav>
  );
}

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full border border-line"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white px-5 py-3 shadow-float sm:px-8"
      >
        <ul>
          <NavLinks
            items={items}
            linkClass="py-1 text-lg"
            onNavigate={() => setOpen(false)}
          />
        </ul>
      </nav>
    </div>
  );
}
