import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-forest pt-14 pb-28 text-white lg:pb-14">
      <div className="shell flex flex-wrap items-start justify-between gap-8">
        <div className="max-w-md">
          <p className="font-display text-2xl">Wedding Selector</p>
          <p className="mt-3 text-sm text-white/80">
            A design prototype. Venues and prices are fictional, photographs are illustrative, and
            nothing you type is sent anywhere.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-8 text-[15px] font-semibold">
          {[
            ["/venues", "Venues"],
            ["/shortlist", "Shortlist"],
            ["/compare", "Compare"],
            ["/plan", "Our plan"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
