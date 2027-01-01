"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { field, label } from "@/components/ui/styles";
import { VenueCard } from "@/components/venue-card";
import { fromPerGuest, venues } from "@/data/venues";

export type Filters = { q: string; type: string; guests: string; budget: string };
const empty: Filters = { q: "", type: "", guests: "", budget: "" };
const types = [...new Set(venues.map((v) => v.type))].sort();

export function Explorer({ initial }: { initial: Filters }) {
  const [filters, setFilters] = useState(initial);
  const set = (key: keyof Filters) => (event: { target: { value: string } }) =>
    setFilters({ ...filters, [key]: event.target.value });

  const q = filters.q.trim().toLowerCase();
  const guests = Number(filters.guests);
  const budget = Number(filters.budget);
  const results = venues.filter((v) => {
    const from = fromPerGuest(v);
    return (
      (!q || `${v.name} ${v.area} ${v.type}`.toLowerCase().includes(q)) &&
      (!filters.type || v.type === filters.type) &&
      (!guests || (guests >= v.min && guests <= v.max)) &&
      (!budget || (from !== undefined && from <= budget))
    );
  });

  return (
    <>
      <form
        onSubmit={(event) => event.preventDefault()}
        className="mt-10 grid gap-4 rounded-3xl border border-stone-200 bg-white/60 p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className={label}>
          Search
          <input
            value={filters.q}
            onChange={set("q")}
            placeholder="Name or area"
            className={field}
          />
        </label>
        <label className={label}>
          Venue type
          <select value={filters.type} onChange={set("type")} className={field}>
            <option value="">All types</option>
            {types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Guests
          <input
            type="number"
            min="1"
            value={filters.guests}
            onChange={set("guests")}
            placeholder="Any"
            className={field}
          />
        </label>
        <label className={label}>
          Up to, per guest
          <select value={filters.budget} onChange={set("budget")} className={field}>
            <option value="">Any budget</option>
            <option value="100">S$100</option>
            <option value="140">S$140</option>
            <option value="180">S$180</option>
          </select>
        </label>
      </form>
      <div className="mt-8 flex items-center justify-between gap-4">
        <p role="status" className="text-sm text-stone-600">
          {results.length} {results.length === 1 ? "venue" : "venues"}
        </p>
        <button
          type="button"
          onClick={() => setFilters(empty)}
          className="cursor-pointer text-sm underline underline-offset-4"
        >
          Clear filters
        </button>
      </div>
      {results.length ? (
        <div className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((venue) => (
            <VenueCard key={venue.slug} venue={venue} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="text-3xl">No venues match yet</h2>
          <p className="mt-3 text-stone-600">Try a different guest count or budget.</p>
          <Button className="mt-6" variant="outline" onClick={() => setFilters(empty)}>
            Show all venues
          </Button>
        </div>
      )}
    </>
  );
}
