"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { field, label } from "@/components/ui/styles";
import { sgd, venues } from "@/data/venues";
import { usePlan, type Plan } from "@/lib/store";

const styles = ["Any", ...new Set(venues.map((v) => v.type))];
const areas = ["Any", ...new Set(venues.map((v) => v.area))];

export function Preferences() {
  const [plan, save] = usePlan();
  const [draft, setDraft] = useState<Plan | null>(null);
  const [saved, setSaved] = useState(false);
  const value = draft ?? plan;
  const update = (patch: Partial<Plan>) => {
    setDraft({ ...value, ...patch });
    setSaved(false);
  };

  function submit(event: FormEvent) {
    event.preventDefault();
    save(value);
    setSaved(true);
  }

  const perGuest = value.guests > 0 ? Math.floor(value.budget / value.guests) : 0;

  return (
    <form onSubmit={submit} className="space-y-7">
      <label className={label}>
        Wedding date
        <input
          type="date"
          value={value.date}
          onChange={(e) => update({ date: e.target.value })}
          className={field}
        />
      </label>
      <label className={label}>
        Guests: <span className="text-charcoal">{value.guests}</span>
        <input
          type="range"
          min="20"
          max="500"
          step="10"
          value={value.guests}
          onChange={(e) => update({ guests: Number(e.target.value) })}
          className="mt-4 w-full accent-sage-700"
        />
      </label>
      <label className={label}>
        Venue budget: <span className="text-charcoal">{sgd(value.budget)}</span>
        <input
          type="range"
          min="3000"
          max="100000"
          step="1000"
          value={value.budget}
          onChange={(e) => update({ budget: Number(e.target.value) })}
          className="mt-4 w-full accent-sage-700"
        />
      </label>
      <p className="rounded-2xl bg-sage-100 p-4 text-sm">
        That is about <strong>{sgd(perGuest)} per guest</strong> for the venue and food.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Style
          <select
            value={value.style}
            onChange={(e) => update({ style: e.target.value })}
            className={field}
          >
            {styles.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Area
          <select
            value={value.area}
            onChange={(e) => update({ area: e.target.value })}
            className={field}
          >
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">Save preferences</Button>
        <Button asChild variant="outline">
          <Link
            href={`/venues?guests=${value.guests}${value.style === "Any" ? "" : `&type=${encodeURIComponent(value.style)}`}${value.area === "Any" ? "" : `&q=${encodeURIComponent(value.area)}`}`}
          >
            See matching venues
          </Link>
        </Button>
      </div>
      <p role="status" className="text-sm text-sage-700">
        {saved ? "Saved in this browser." : ""}
      </p>
    </form>
  );
}
