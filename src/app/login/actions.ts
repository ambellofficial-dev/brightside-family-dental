"use server";

import { redirect } from "next/navigation";
import { isStaff } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";

export type LoginState = { message?: string };

export async function signIn(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    return { message: "Enter your email and password." };
  }

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    if (error.code === "invalid_credentials") {
      return { message: "That email or password is incorrect." };
    }
    if (error.status === 429) {
      return { message: "Too many attempts. Wait a minute and try again." };
    }
    console.error("Sign-in failed:", error);
    return { message: "We couldn’t sign you in. Please try again." };
  }
  if (!isStaff(data.user)) {
    await supabase.auth.signOut();
    return { message: "This account doesn’t have staff access." };
  }
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}
