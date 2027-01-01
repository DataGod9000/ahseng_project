"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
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
  const [open, setOpen] = useState(false);

  const item = (link: (typeof links)[number], block = false) => {
    const current = path.startsWith(link.href);
    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={current ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center gap-2 border-b-2 border-transparent text-[15px] font-semibold",
            block ? "h-14 border-b border-line" : "h-16 text-text-2 hover:text-ink",
            current && (block ? "text-forest" : "border-forest text-ink"),
          )}
        >
          {link.label}
          {link.href === "/shortlist" && saved.length > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1.5 text-xs text-white">
              {saved.length}
            </span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-line bg-ivory">
      <nav aria-label="Main" className="shell flex items-center justify-between gap-6">
        <Link href="/" className="flex h-16 items-center font-display text-2xl">
          Wedding Selector
        </Link>
        <ul className="hidden gap-8 md:flex">{links.map((link) => item(link))}</ul>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mr-2 flex h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-[15px] font-semibold md:hidden"
        >
          <Menu aria-hidden className="size-5" /> Menu
        </button>
      </nav>
      <Dialog open={open} onClose={() => setOpen(false)} title="Menu" variant="drawer">
        <ul>{links.map((link) => item(link, true))}</ul>
      </Dialog>
    </header>
  );
}
