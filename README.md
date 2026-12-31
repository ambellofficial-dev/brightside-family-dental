# Brightside Family Dental

A website and booking system for a fictional dental clinic in Austin, TX. Built as a portfolio project.

- **Patients** can read about services and prices, book an open time online, or send a message.
- **Staff** can sign in to confirm, reschedule, complete or cancel appointments and handle messages.

**Live site:** https://brightside-family-dental.vercel.app

Built with Next.js 16, React 19, Tailwind CSS 4, Supabase (Postgres and sign-in) and Resend (email).

## How it works

- **No double booking.** A unique index in Postgres decides who gets a slot, even if two people book at the same moment. Cancelling frees the time.
- **Private patient details.** Row Level Security lets visitors add a booking or message but never read one. Only accounts marked as staff can.
- **Austin time everywhere.** Slots are correct wherever the visitor or server is, including when the clocks change. Sundays and major US holidays are closed.
- **Spam limits.** A hidden field catches simple bots. The database accepts 3 submissions per email address a day and 20 an hour overall, for each form.

## Run it locally

You need Node.js 24 and a free [Supabase](https://supabase.com) project.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase values and `DEMO_STAFF_PASSWORD`.
3. In the Supabase SQL Editor, run each file in `supabase/migrations` once, in order.
4. Add the staff login and sample data: `npm run seed`
5. Start the site: `npm run dev`, then open http://localhost:3000. Staff sign in at `/login`.

Contact form emails are optional. Without the Resend values, messages still appear on the dashboard.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm test` | Runs the tests. They use a temporary database, never Supabase |
| `npm run lint` | Checks the code style |
| `npm run build` | Builds the production site |
| `npm run seed` | Replaces the sample data. It deletes only rows with an `@example.com` email |

## Deploy to Vercel

Add these environment variables to the project:

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The whole site |
| `SUPABASE_SECRET_KEY`, `CRON_SECRET` | The daily sample data refresh set up in `vercel.json` |
| `RESEND_API_KEY`, `CONTACT_EMAIL_TO` | Contact form emails |

`SUPABASE_SECRET_KEY` has full database access. Never commit it or give it a name starting with `NEXT_PUBLIC_`.
