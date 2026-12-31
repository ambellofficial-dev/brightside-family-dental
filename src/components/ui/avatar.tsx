export function Avatar({
  initials,
  className = "size-19 text-2xl",
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-mint-deep font-extrabold text-teal-dark ${className}`}
    >
      {initials}
    </span>
  );
}
