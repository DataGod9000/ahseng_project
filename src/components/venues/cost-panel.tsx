"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Estimate, guestLabel, headline, priceText } from "@/components/venues/estimate";
import { SaveButton } from "@/components/venues/save-button";
import { estimate, priceLabel, type Venue } from "@/data/venues";
import { usePlan } from "@/lib/store";

function GuestStepper() {
  const [plan, setPlan] = usePlan();
  const set = (guests: number) => setPlan({ ...plan, guests: Math.min(500, Math.max(10, guests)) });
  const round =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong hover:border-ink";
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
      <p className="text-sm font-semibold">Guests</p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="10 fewer guests"
          className={round}
          onClick={() => set(plan.guests - 10)}
        >
          <Minus aria-hidden className="size-4" />
        </button>
        <output className="w-10 text-center font-bold tabular-nums">{plan.guests}</output>
        <button
          type="button"
          aria-label="10 more guests"
          className={round}
          onClick={() => set(plan.guests + 10)}
        >
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}

/** Sticky side panel on desktop, bottom bar on small screens. */
export function CostPanel({ venue }: { venue: Venue }) {
  const [plan] = usePlan();
  const best = headline(venue, plan.guests);
  const enquire = `/enquiry?venue=${venue.slug}`;
  return (
    <>
      <aside
        aria-label="Your estimate"
        className="hidden space-y-4 rounded-(--radius-media) border border-line bg-surface p-6 shadow-(--shadow-float) lg:sticky lg:top-24 lg:block"
      >
        <GuestStepper />
        <Estimate venue={venue} />
        <Button asChild className="w-full">
          <Link href={enquire}>Enquire about this venue</Link>
        </Button>
        <SaveButton slug={venue.slug} name={venue.name} variant="labelled" className="w-full" />
        <p className="text-sm text-muted">Before GST and service charge. Not a booking.</p>
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-line bg-ivory px-5 py-3 lg:hidden">
        <div>
          <p className="text-sm text-muted">{guestLabel(best?.pack, plan.guests)}</p>
          <p className="text-xl font-bold text-brass tabular-nums">
            {priceText(venue, best?.total, plan.guests)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <SaveButton
            slug={venue.slug}
            name={venue.name}
            className="size-12 border border-line-strong"
          />
          <Button asChild>
            <Link href={enquire}>Enquire</Link>
          </Button>
        </div>
      </div>
    </>
  );
}

export function Packages({ venue }: { venue: Venue }) {
  const [plan] = usePlan();
  return (
    <ul className="divide-y divide-line border-y border-line">
      {venue.packages.map((p) => {
        const total = plan.guests > venue.max ? undefined : estimate(p, plan.guests);
        return (
          <li key={p.name} className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
            <div>
              <p className="text-lg font-bold">{p.name}</p>
              <p className="text-sm text-muted">
                {priceLabel(p)}
                {p.minimum ? `, minimum ${p.minimum} guests` : ""}
              </p>
              <ul className="mt-2 list-disc pl-5 text-text-2 marker:text-sage">
                {p.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="sm:text-right">
              <p className="price">{priceText(venue, total, plan.guests)}</p>
              {total !== undefined && (
                <p className="text-sm text-muted">{guestLabel(p, plan.guests)}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
