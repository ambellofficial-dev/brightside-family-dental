import type { ComponentProps, ReactNode } from "react";

/** A radio button styled as a tile. Keeps native keyboard and screen reader behavior. */
export function Option({
  children,
  className = "",
  ...input
}: { children: ReactNode; className?: string } & ComponentProps<"input">) {
  return (
    <label
      className={`relative flex min-h-13 cursor-pointer items-center justify-center rounded-field border border-line bg-white px-2 py-1.5 text-center font-semibold hover:border-teal has-checked:border-teal has-checked:bg-mint-selected has-checked:text-teal-dark has-checked:ring-1 has-checked:ring-teal has-disabled:cursor-not-allowed has-disabled:border-line has-disabled:text-ink/45 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal ${className}`}
    >
      <input
        type="radio"
        className="absolute inset-0 cursor-[inherit] opacity-0"
        {...input}
      />
      {children}
    </label>
  );
}
