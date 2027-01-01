import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Wedding Selector", template: "%s · Wedding Selector" },
  description: "Explore and compare wedding venues in Singapore (demonstration data).",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
          Skip to content
        </a>
        <header className="border-b border-stone-300">
          <nav
            aria-label="Main"
            className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4"
          >
            <Link href="/" className="font-display mr-auto text-xl">
              Wedding Selector
            </Link>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          {children}
        </main>
        <footer className="border-t border-stone-300 p-4 text-center text-sm text-stone-600">
          Demonstration only. Venues and prices are fictional. No bookings are made.
        </footer>
      </body>
    </html>
  );
}
