import { TRAP_FIELD } from "@/lib/spam";

/** Spam trap. Off screen, out of the tab order and hidden from screen readers. */
export function TrapField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        Leave this blank
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
