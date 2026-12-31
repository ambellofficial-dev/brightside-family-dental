import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { clinic } from "@/lib/clinic";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `${clinic.name} | Dentist in Austin, TX`,
    template: `%s | ${clinic.name}`,
  },
  description: clinic.description,
  openGraph: { type: "website", siteName: clinic.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="fixed -top-20 left-4 z-50 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
