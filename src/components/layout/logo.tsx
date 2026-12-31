import Link from "next/link";
import { clinic } from "@/lib/clinic";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex min-h-11 items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-xl"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-teal">
        <svg
          viewBox="7 7 18 18"
          className="size-5"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11.6 8.5c-2.2 0-3.6 1.8-3.6 4.2 0 1.7.6 2.7 1 4.2.5 1.8.6 6.6 2.5 6.6 2 0 1.5-5 4.5-5s2.5 5 4.5 5c1.9 0 2-4.8 2.500-6.600.4-1.500 1-2.500 1-4.200 0-2.400-1.400-4.200-3.600-4.200-1.700 0-2.700 1-4.400 1s-2.700-1-4.400-1Z" />
        </svg>
      </span>
      {clinic.name}
    </Link>
  );
}
