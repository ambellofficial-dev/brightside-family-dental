import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseEnv } from "./env";
import type { Database } from "./types";

/** Client that acts as the signed-in staff member, using the session cookie. */
export async function createSessionClient() {
  // Supabase checks session expiry against the clock, so never run this while prerendering.
  await connection();
  const { url, key } = supabaseEnv();
  const cookieStore = await cookies();
  return createServerClient<Database>(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Pages cannot set cookies while rendering. src/proxy.ts refreshes the session instead.
        }
      },
    },
  });
}
