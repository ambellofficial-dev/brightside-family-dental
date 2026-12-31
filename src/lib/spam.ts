/** Hidden from people, but simple bots fill it in. Not a name browsers autofill. */
export const TRAP_FIELD = "leave_blank";

/** Raised by the limits in supabase/migrations/0002_spam_limits.sql. */
export const RATE_LIMITED = "PT429";

export function isTrapped(formData: FormData) {
  return Boolean(formData.get(TRAP_FIELD));
}
