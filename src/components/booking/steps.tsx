const labels = ["Service", "Date & time", "Your details"];

export function Steps({ current }: { current: number }) {
  return (
    <ol
      aria-label="Booking steps"
      className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[15px]"
    >
      {labels.map((label, index) => {
        const step = index + 1;
        const reached = step <= current;
        return (
          <li
            key={label}
            aria-current={step === current ? "step" : undefined}
            className={`flex items-center gap-2 font-semibold ${reached ? "text-teal-dark" : "text-ink-soft"}`}
          >
            <span
              className={`grid size-7.5 place-items-center rounded-full text-sm font-bold ${reached ? "bg-teal text-white" : "bg-mint-selected"}`}
            >
              {step}
            </span>
            {label}
            {step < current && <span className="sr-only">(done)</span>}
          </li>
        );
      })}
    </ol>
  );
}
