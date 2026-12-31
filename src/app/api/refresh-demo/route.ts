import { createHash, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { refreshDemoData } from "@/lib/demo-data";
import { supabaseEnv } from "@/lib/supabase/env";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** Called daily by Vercel Cron (see vercel.json), which sends CRON_SECRET. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const given = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(digest(given), digest(`Bearer ${secret}`))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    console.error("Demo refresh skipped: SUPABASE_SECRET_KEY is not set.");
    return new Response("Not configured", { status: 500 });
  }

  try {
    const appointments = await refreshDemoData(
      createClient(supabaseEnv().url, secretKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      }),
    );
    return Response.json({ appointments });
  } catch (error) {
    console.error("Demo refresh failed:", error);
    return new Response("Failed", { status: 500 });
  }
}
