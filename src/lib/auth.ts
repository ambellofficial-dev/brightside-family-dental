import "server-only";
import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createSessionClient } from "./supabase/server";

export function isStaff(user: Pick<User, "app_metadata"> | null | undefined) {
  return user?.app_metadata?.role === "staff";
}

/**
 * Returns the signed-in staff member or redirects to the login page.
 * Call this in every dashboard page and action. The proxy is only a first check.
 */
export const requireStaff = cache(async () => {
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isStaff(user)) redirect("/login");
  const name: unknown = user.user_metadata.name;
  return {
    supabase,
    name: typeof name === "string" && name ? name : (user.email ?? "Staff"),
  };
});
