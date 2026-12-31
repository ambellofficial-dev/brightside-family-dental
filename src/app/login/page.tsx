import type { Metadata } from "next";
import { Logo } from "@/components/layout/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Staff Sign In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="grid flex-1 place-items-center bg-mint px-5 py-12 outline-none"
    >
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-panel border border-line bg-white p-6 sm:p-9">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Staff sign in
          </h1>
          <p className="mt-1.5 text-ink-soft">
            For the front desk and clinical team.
          </p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
