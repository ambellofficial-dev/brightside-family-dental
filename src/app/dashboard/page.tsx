import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/login/actions";
import { AppointmentList } from "@/components/dashboard/appointment-list";
import { ContactList } from "@/components/dashboard/contact-list";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { requireStaff } from "@/lib/auth";
import { getAvailability } from "@/lib/availability";
import {
  getAppointments,
  getContactRequests,
  getStats,
  LIST_LIMIT,
} from "@/lib/dashboard";

export const metadata: Metadata = {
  title: "Staff Dashboard",
  robots: { index: false, follow: false },
};

const tabs = [
  { label: "All", status: undefined },
  { label: "New", status: "new" },
  { label: "Confirmed", status: "confirmed" },
  { label: "Completed", status: "completed" },
  { label: "Cancelled", status: "cancelled" },
] as const;

async function SignedInAs() {
  const { name } = await requireStaff();
  return <span className="max-sm:sr-only">Signed in as {name}</span>;
}

async function Dashboard({
  searchParams,
}: Pick<PageProps<"/dashboard">, "searchParams">) {
  await requireStaff();
  const params = await searchParams;
  const current = tabs.find((tab) => tab.status === params.status) ?? tabs[0];

  const [stats, appointments, requests, days] = await Promise.all([
    getStats(),
    getAppointments(current.status),
    getContactRequests(),
    getAvailability(),
  ]);

  return (
    <>
      <dl className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          ["New requests", stats.fresh],
          ["Today", stats.today],
          ["This week", stats.week],
        ].map(([label, value]) => (
          <Card key={label} tone="mint">
            <dt className="font-semibold text-ink-soft">{label}</dt>
            <dd className="mt-1 text-4xl font-extrabold text-teal-dark">
              {value}
            </dd>
          </Card>
        ))}
      </dl>

      <section
        aria-label="Appointments"
        className="mt-7 overflow-hidden rounded-card border border-line"
      >
        <nav
          aria-label="Filter appointments"
          className="border-b border-line bg-mint px-5 py-3 sm:px-6"
        >
          <ul className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <li key={tab.label}>
                <Link
                  href={
                    tab.status ? `/dashboard?status=${tab.status}` : "/dashboard"
                  }
                  scroll={false}
                  aria-current={tab === current ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 text-sm font-bold hover:border-teal aria-[current=page]:border-teal aria-[current=page]:bg-teal aria-[current=page]:text-white"
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <h2 className="sr-only">{current.label} appointments</h2>
        <AppointmentList
          key={current.label}
          appointments={appointments}
          days={days}
        />
        {appointments.length === LIST_LIMIT && (
          <p className="border-t border-line px-6 py-3 text-sm text-ink-soft">
            Showing the latest {LIST_LIMIT} appointments.
          </p>
        )}
      </section>

      <section
        aria-labelledby="messages-title"
        className="mt-10 overflow-hidden rounded-card border border-line"
      >
        <h2
          id="messages-title"
          className="border-b border-line bg-mint px-5 py-4 text-lg font-bold sm:px-6"
        >
          Contact messages
        </h2>
        <ContactList requests={requests} />
      </section>
    </>
  );
}

export default function DashboardPage({
  searchParams,
}: PageProps<"/dashboard">) {
  return (
    <>
      <header className="on-dark bg-ink text-white">
        <Container
          width="wide"
          className="flex min-h-14 items-center justify-between gap-4"
        >
          <p className="font-extrabold">Brightside · Staff dashboard</p>
          <div className="flex items-center gap-4 text-sm text-mint-deep">
            <Suspense>
              <SignedInAs />
            </Suspense>
            <form action={signOut}>
              <button
                type="submit"
                className="min-h-11 px-1 font-bold whitespace-nowrap text-white hover:underline"
              >
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="pt-10 pb-20">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Appointments
          </h1>
          <p className="mt-1.5 text-ink-soft">Sample data for the demo.</p>
          <Suspense
            fallback={
              <div role="status" className="mt-7">
                <span className="sr-only">Loading appointments…</span>
                <div className="h-28 rounded-card bg-mint motion-safe:animate-pulse" />
                <div className="mt-7 h-96 rounded-card bg-mint motion-safe:animate-pulse" />
              </div>
            }
          >
            <Dashboard searchParams={searchParams} />
          </Suspense>
        </Container>
      </main>
    </>
  );
}
