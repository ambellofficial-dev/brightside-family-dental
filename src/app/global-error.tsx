"use client";

import { clinic } from "@/lib/clinic";

/** Last resort if the root layout itself fails, so it cannot rely on the site's styles. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: "20vh 20px",
          textAlign: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#f2faf9",
          color: "#12303a",
        }}
      >
        <title>{`Something went wrong | ${clinic.name}`}</title>
        <h1>Something went wrong.</h1>
        <p>Please try again, or call {clinic.phone}.</p>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            minHeight: 44,
            padding: "0 24px",
            border: 0,
            borderRadius: 999,
            background: "#0f7f7d",
            color: "#fff",
            font: "inherit",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
