"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShortlist } from "@/lib/store";
import { cn } from "@/lib/utils";

const links = [
  { href: "/venues", label: "Venues" },
  { href: "/shortlist", label: "Shortlist" },
  { href: "/compare", label: "Compare" },
  { href: "/plan", label: "Our plan" },
];

export function SiteHeader() {
  const path = usePathname();
  const [saved] = useShortlist();
  return (
    <header className="sticky top-0 z-30 border-b border-hairline-soft bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8"
      >
        <Link href="/" className="py-4 text-lg font-bold tracking-tight text-ink-deep">
          Wedding Selector
        </Link>
        <ul className="order-last flex w-full justify-between gap-1 pb-3 md:order-none md:w-auto md:gap-2 md:pb-0">
          {links.map((link) => {
            const current = path.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center rounded-full border px-2.5 text-sm font-bold whitespace-nowrap sm:px-4",
                    current
                      ? "border-ink-deep bg-ink-deep text-white"
                      : "border-hairline hover:bg-soft",
                  )}
                >
                  {link.label}
                  {link.href === "/shortlist" && saved.length > 0 && (
                    <span className="ml-1.5 rounded-full bg-cobalt px-1.5 text-xs text-white">
                      {saved.length}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/venues"
          className="my-3 flex h-10 items-center rounded-full bg-soft px-5 text-sm text-steel"
        >
          Search venues
        </Link>
      </nav>
    </header>
  );
}
