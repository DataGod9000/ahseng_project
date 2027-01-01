"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { VenueRow } from "@/components/venues/venue-row";
import { venues } from "@/data/venues";
import { useShortlist } from "@/lib/store";

export default function ShortlistPage() {
  const [saved, setSaved] = useShortlist();
  const [picked, setPicked] = useState<string[]>([]);
  const items = venues.filter((v) => saved.includes(v.slug));
  const selected = picked.filter((slug) => saved.includes(slug));

  return (
    <div className="shell pt-10">
      <h1>Our shortlist</h1>
      {items.length === 0 ? (
        <div className="py-16 text-center">
          <h2>Nothing saved yet</h2>
          <p className="mt-2 text-text-2">Tap the heart on any venue to keep it here.</p>
          <Button asChild className="mt-6">
            <Link href="/venues">Browse venues</Link>
          </Button>
        </div>
      ) : (
        <>
          <p className="mt-2 text-text-2">Tick two or three venues to compare them.</p>
          <div className="mt-6">
            {items.map((venue) => {
              const checked = selected.includes(venue.slug);
              return (
                <VenueRow
                  key={venue.slug}
                  venue={venue}
                  footer={
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
                        <input
                          type="checkbox"
                          className="size-5 accent-forest"
                          checked={checked}
                          disabled={!checked && selected.length >= 3}
                          onChange={(e) =>
                            setPicked(
                              e.target.checked
                                ? [...selected, venue.slug]
                                : selected.filter((s) => s !== venue.slug),
                            )
                          }
                        />
                        Compare<span className="sr-only"> {venue.name}</span>
                      </label>
                      <Button
                        variant="text"
                        size="bare"
                        onClick={() => setSaved(saved.filter((s) => s !== venue.slug))}
                      >
                        Remove<span className="sr-only"> {venue.name}</span>
                      </Button>
                    </div>
                  }
                />
              );
            })}
          </div>
          <div className="sticky bottom-0 z-20 flex items-center justify-between gap-4 border-t border-line bg-ivory py-4">
            <p role="status" className="font-semibold">
              {selected.length} of 3 selected
            </p>
            {selected.length >= 2 ? (
              <Button asChild>
                <Link href={`/compare?ids=${selected.join(",")}`}>Compare venues</Link>
              </Button>
            ) : (
              <Button disabled>Compare venues</Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
