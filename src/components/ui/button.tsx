import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-teal text-white hover:bg-teal-dark",
  outline: "border-2 border-teal bg-white text-teal-dark hover:bg-mint",
  quiet: "border border-field bg-white text-ink hover:bg-mint",
  inverse: "bg-white text-teal-dark hover:bg-mint",
};

const sizes = {
  sm: "min-h-11 px-5 text-sm",
  md: "min-h-11 px-6 text-[15px]",
  lg: "min-h-13 px-7 text-base",
};

type Style = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

function buttonClass({ variant = "primary", size = "md" }: Style, extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full text-center font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: Style & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size }, className)}
      {...props}
    />
  );
}

/** Internal routes use next/link; tel:, mailto: and external URLs use a plain anchor. */
export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: Style & Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const classes = buttonClass({ variant, size }, className);
  return href.startsWith("/") ? (
    <Link href={href} className={classes} {...props} />
  ) : (
    <a href={href} className={classes} {...props} />
  );
}
