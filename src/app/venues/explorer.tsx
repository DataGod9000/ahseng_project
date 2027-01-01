"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { FilterPanel } from "@/components/filters/filter-panel";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { headline } from "@/components/venues/estimate";
import { VenueRow } from "@/components/venues/venue-row";
import { fromPerGuest, venues, type Venue } from "@/data/venues";
import { emptyFilters, type Filters } from "@/lib/filters";
import { usePlan } from "@/lib/store";

const PAGE = 6;

const sorts: Record<string, (a: Venue, b: Venue, guests: number) => number> = {
  featured: () => 0,
  cost: (a, b, guests) =>
    (headline(a, guests)?.total ?? Infinity) - (headline(b, guests)?.total ?? Infinity),
  capacity: (a, b) => b.max - a.max,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function Explorer({ initial, guests }: { initial: Filters; guests?: number }) {
  const [filters, setFilters] = useState(initial);
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  const [plan, setPlan] = usePlan();
  // A guest count arriving in the link wins until the couple edits it here.
  const [fromLink, setFromLink] = useState(guests);
  const count = fromLink ?? plan.guests;

  const change = (next: Filters) => {
    setFilters(next);
    setShown(PAGE);
  };
  const setGuests = (next: number) => {
    setFromLink(undefined);
    setPlan({ ...plan, guests: next });
  };

  const q = filters.q.trim().toLowerCase();
  const budget = Number(filters.budget);
  const results = venues
    .filter((v) => {
      const from = fromPerGuest(v);
      return (
        (!q || `${v.name} ${v.area} ${v.type}`.toLowerCase().includes(q)) &&
        (!filters.types.length || filters.types.includes(v.type)) &&
        (!filters.settings.length || filters.settings.includes(v.setting)) &&
        (!filters.fitsOnly || !count || (count >= v.min && count <= v.max)) &&
        (!budget || (from !== undefined && from <= budget))
      );
    })
    .sort((a, b) => sorts[sort](a, b, count));

  const active =
    filters.types.length +
    filters.settings.length +
    [filters.q, filters.budget, filters.fitsOnly].filter(Boolean).length;
  const noun = results.length === 1 ? "venue" : "venues";

  const panel = (
    <FilterPanel filters={filters} onChange={change} guests={count} onGuests={setGuests} />
  );

  return (
    <div className="mt-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <aside aria-label="Filters" className="hidden lg:block">
        {!drawer && panel}
      </aside>
      <div>
        <div className="sticky top-16 z-20 -mx-5 flex items-center justify-between gap-3 border-b border-line bg-ivory px-5 py-3 sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:px-0 lg:pt-0">
          <Button
            variant="secondary"
            size="small"
            className="lg:hidden"
            onClick={() => setDrawer(true)}
          >
            <SlidersHorizontal aria-hidden className="size-4" />
            Filters{active ? ` (${active})` : ""}
          </Button>
          <p role="status" className="hidden font-semibold sm:block">
            {results.length} {noun}
          </p>
          <div className="flex items-center gap-4">
            {active > 0 && (
              <Button
                variant="text"
                size="bare"
                className="hidden lg:inline-flex"
                onClick={() => change(emptyFilters)}
              >
                Clear filters
              </Button>
            )}
            <label className="flex items-center gap-2 text-sm font-semibold">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-11 rounded-full border border-line-strong bg-surface px-3 text-sm"
              >
                <option value="featured">Featured</option>
                <option value="cost">Lowest estimate</option>
                <option value="capacity">Largest capacity</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>

        <div className="pt-4">
          {results.slice(0, shown).map((venue) => (
            <VenueRow key={venue.slug} venue={venue} />
          ))}
        </div>

        {results.length === 0 && (
          <div className="py-16 text-center">
            <h2>No venues match yet</h2>
            <p className="mt-2 text-text-2">Try fewer filters or a different guest count.</p>
            <Button className="mt-6" onClick={() => change(emptyFilters)}>
              Clear filters
            </Button>
          </div>
        )}
        {results.length > shown && (
          <div className="pt-8 text-center">
            <Button variant="secondary" onClick={() => setShown(shown + PAGE)}>
              Show {Math.min(PAGE, results.length - shown)} more
            </Button>
          </div>
        )}
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title="Filters" variant="drawer">
        {drawer && panel}
        <div className="sticky bottom-0 -mx-5 mt-6 -mb-5 flex gap-3 border-t border-line bg-ivory p-4">
          <Button variant="secondary" onClick={() => change(emptyFilters)}>
            Clear
          </Button>
          <Button className="flex-1" onClick={() => setDrawer(false)}>
            Show {results.length} {noun}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
