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
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-ivory/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8"
      >
        <Link href="/" className="py-4 font-display text-2xl tracking-wide">
          Wedding Selector
        </Link>
        <ul className="flex w-full justify-between gap-5 sm:w-auto sm:justify-end sm:gap-8">
          {links.map((link) => {
            const current = path.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "block border-b-2 border-transparent py-3 text-sm whitespace-nowrap sm:py-5",
                    current ? "border-sage-700" : "text-stone-600 hover:text-charcoal",
                  )}
                >
                  {link.label}
                  {link.href === "/shortlist" && saved.length > 0 && (
                    <span className="ml-1.5 rounded-full bg-sage-700 px-1.5 py-0.5 text-xs text-white">
                      {saved.length}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
