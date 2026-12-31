/**
 * Creates the demo staff login and sample appointments. Safe to run again:
 * it replaces only rows whose email ends in @example.com.
 *
 *   npm run seed
 *
 * DEMO_STAFF_PASSWORD is needed the first time. Later runs change the password
 * only when it is set.
 */
import { createClient } from "@supabase/supabase-js";
import { refreshDemoData } from "../src/lib/demo-data.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;
if (!url || !secretKey) {
  console.error(
    "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local.",
  );
  process.exit(1);
}

const staffEmail = process.env.DEMO_STAFF_EMAIL || "frontdesk@example.com";
const staffPassword = process.env.DEMO_STAFF_PASSWORD;

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function check(error: { message: string } | null, action: string) {
  if (error) throw new Error(`${action}: ${error.message}`);
}

async function seedStaff() {
  const attributes = {
    ...(staffPassword && { password: staffPassword }),
    email_confirm: true,
    app_metadata: { role: "staff" },
    user_metadata: { name: "Front desk" },
  };
  const { data, error: listError } = await supabase.auth.admin.listUsers({
    perPage: 1000,
  });
  check(listError, "List users");
  const user = data.users.find((candidate) => candidate.email === staffEmail);
  if (!user) {
    if (!staffPassword) {
      throw new Error("Set DEMO_STAFF_PASSWORD in .env.local to create the staff login.");
    }
    const { error } = await supabase.auth.admin.createUser({
      email: staffEmail,
      ...attributes,
    });
    check(error, "Create staff user");
    return;
  }
  const { error: updateError } = await supabase.auth.admin.updateUserById(
    user.id,
    attributes,
  );
  check(updateError, "Update staff user");
}

try {
  await seedStaff();
  const count = await refreshDemoData(supabase);
  console.log(`Added ${count} sample appointments and 2 contact requests.`);
  console.log(`Staff login: ${staffEmail}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
