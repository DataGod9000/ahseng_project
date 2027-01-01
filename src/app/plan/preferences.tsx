"use client";

import Link from "next/link";
import { venueTypes } from "@/components/filters/filter-panel";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { headline } from "@/components/venues/estimate";
import { photo, sgd, venues } from "@/data/venues";
import { usePlan, type Plan } from "@/lib/store";
import Image from "next/image";

export function Preferences() {
  const [plan, setPlan] = usePlan();
  const update = (patch: Partial<Plan>) => setPlan({ ...plan, ...patch });

  const matches = venues
    .flatMap((venue) => {
      const best = headline(venue, plan.guests);
      const fits = plan.guests >= venue.min && plan.guests <= venue.max;
      const styled = plan.style === "Any" || venue.type === plan.style;
      return best && fits && styled && best.total <= plan.budget ? [{ venue, best }] : [];
    })
    .sort((a, b) => a.best.total - b.best.total);

  const query = new URLSearchParams({
    guests: String(plan.guests),
    ...(plan.style !== "Any" && { type: plan.style }),
  });

  return (
    <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <Input
          label="Wedding date"
          type="date"
          value={plan.date}
          onChange={(e) => update({ date: e.target.value })}
        />
        <Input
          label="Estimated guests"
          type="number"
          inputMode="numeric"
          min={10}
          max={500}
          value={plan.guests || ""}
          onChange={(e) => update({ guests: Number(e.target.value) })}
        />
        <div>
          <Input
            label="Venue and food budget (S$)"
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            value={plan.budget || ""}
            onChange={(e) => update({ budget: Number(e.target.value) })}
          />
          {plan.guests > 0 && (
            <p className="mt-2 text-sm text-muted">
              About {sgd(Math.floor(plan.budget / plan.guests))} per guest.
            </p>
          )}
        </div>
        <Select
          label="Preferred venue style"
          value={plan.style}
          onChange={(e) => update({ style: e.target.value })}
        >
          <option value="Any">Any style</option>
          {venueTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
        <p className="text-sm text-muted">Changes are kept in this browser as you type.</p>
      </form>

      <section aria-labelledby="matches" className="lg:border-l lg:border-line lg:pl-12">
        <h2 id="matches" aria-live="polite">
          {matches.length} {matches.length === 1 ? "venue fits" : "venues fit"}
        </h2>
        {matches.length === 0 && (
          <p className="mt-3 text-text-2">
            Nothing fits all three yet. Try a higher budget or another style.
          </p>
        )}
        <ul className="mt-4 divide-y divide-line">
          {matches.slice(0, 5).map(({ venue, best }) => (
            <li key={venue.slug}>
              <Link href={`/venues/${venue.slug}`} className="group flex items-center gap-4 py-3">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-(--radius-control) bg-sand">
                  <Image
                    src={photo(venue.photos[0])}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg leading-tight group-hover:underline">
                    {venue.name}
                  </span>
                  <span className="text-sm text-muted">{venue.area}</span>
                </span>
                <span className="font-bold text-brass tabular-nums">{sgd(best.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-6">
          <Link href={`/venues?${query}`}>See these in venues</Link>
        </Button>
      </section>
    </div>
  );
}
