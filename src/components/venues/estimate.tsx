"use client";

import { estimate, sgd, type Package, type Venue } from "@/data/venues";
import { usePlan } from "@/lib/store";

/**
 * The couple's own number. Meals are preferred over hire-only fees so that
 * venues are compared like for like. No number for a guest list the venue
 * cannot hold.
 */
export function headline(venue: Venue, guests: number) {
  if (guests > venue.max) return undefined;
  const priced = venue.packages.flatMap((p) => {
    const total = estimate(p, guests);
    return total === undefined ? [] : [{ total, pack: p }];
  });
  const meals = priced.filter((o) => o.pack.basis === "per-person");
  return (meals.length ? meals : priced).sort((a, b) => a.total - b.total)[0];
}

/** Says so when a package minimum, not the guest list, sets the total. */
export function guestLabel(pack: Package | undefined, guests: number) {
  const minimum = pack?.basis === "per-person" ? (pack.minimum ?? 0) : 0;
  return minimum > guests ? `Minimum spend, ${minimum} guests` : `For ${guests} guests`;
}

export function priceText(venue: Venue, total: number | undefined, guests: number) {
  if (total !== undefined) return sgd(total);
  return guests > venue.max ? "Too small" : "On request";
}

export function FitNotes({
  venue,
  total,
  guests,
  budget,
}: {
  venue: Venue;
  total?: number;
  guests: number;
  budget: number;
}) {
  const fits = guests >= venue.min && guests <= venue.max;
  return (
    <>
      {!fits && (
        <p className="text-sm font-semibold text-warning">
          {guests > venue.max ? `Holds up to ${venue.max}` : `Needs at least ${venue.min}`} guests
        </p>
      )}
      {total !== undefined && (
        <p className={`text-sm font-semibold ${total > budget ? "text-warning" : "text-success"}`}>
          {total > budget ? `${sgd(total - budget)} over your budget` : "Within your budget"}
        </p>
      )}
    </>
  );
}

export function Estimate({ venue }: { venue: Venue }) {
  const [plan] = usePlan();
  const best = headline(venue, plan.guests);
  return (
    <div>
      <p className="text-sm text-muted">{guestLabel(best?.pack, plan.guests)}</p>
      <p className="price">{priceText(venue, best?.total, plan.guests)}</p>
      {best && (
        <p className="text-sm text-text-2">
          {best.pack.name}
          {best.pack.basis === "per-person" ? `, ${sgd(best.pack.price!)} each` : ", venue fee"}
        </p>
      )}
      <FitNotes venue={venue} total={best?.total} guests={plan.guests} budget={plan.budget} />
    </div>
  );
}
