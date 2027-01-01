import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const body = Jost({ subsets: ["latin"], variable: "--font-jost" });

export const metadata: Metadata = {
  title: { default: "Wedding Selector", template: "%s · Wedding Selector" },
  description: "Discover and compare wedding venues in Singapore. Prototype with fictional data.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="mt-24 bg-charcoal px-5 py-12 text-ivory sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-display text-3xl">Wedding Selector</p>
              <p className="mt-2 max-w-md text-sm text-stone-300">
                A design prototype. Venues and prices are fictional, photographs are illustrative
                and nothing you enter is sent anywhere.
              </p>
            </div>
            <Link href="/venues" className="text-sm underline underline-offset-4">
              Browse all venues
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
