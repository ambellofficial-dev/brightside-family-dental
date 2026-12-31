import type { ReactNode } from "react";

const tones = {
  outline: "border border-line bg-white",
  mint: "bg-mint",
};

export function Card({
  tone = "outline",
  className = "",
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`rounded-card p-6 sm:p-7 ${tones[tone]} ${className}`}>
      {children}
    </div>
  );
}
