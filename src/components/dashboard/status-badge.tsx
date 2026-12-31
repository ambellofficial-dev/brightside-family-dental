import type { AppointmentStatus } from "@/lib/supabase/types";

const styles: Record<AppointmentStatus, { label: string; className: string }> =
  {
    new: { label: "New", className: "bg-amber-100 text-amber-900" },
    confirmed: {
      label: "Confirmed",
      className: "bg-emerald-100 text-emerald-900",
    },
    completed: { label: "Completed", className: "bg-line text-ink" },
    cancelled: { label: "Cancelled", className: "bg-red-50 text-red-800" },
  };

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { label, className } = styles[status];
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${className}`}
    >
      {label}
    </span>
  );
}
