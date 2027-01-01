"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { eyebrow } from "@/components/ui/styles";
import { VenueCard } from "@/components/venue-card";
import { venues } from "@/data/venues";
import { useShortlist } from "@/lib/store";

export default function ShortlistPage() {
  const [saved] = useShortlist();
  const [picked, setPicked] = useState<string[]>([]);
  const items = venues.filter((v) => saved.includes(v.slug));
  const selected = picked.filter((slug) => saved.includes(slug));

  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <p className={eyebrow}>Saved</p>
      <h1 className="mt-2 text-3xl sm:text-5xl">Our shortlist</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-3xl">Nothing saved yet</h2>
          <p className="mt-3 text-steel">Tap the heart on any venue to keep it here.</p>
          <Button asChild className="mt-6">
            <Link href="/venues">Explore venues</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="text-steel">Choose two or three to compare.</p>
            {selected.length >= 2 ? (
              <Button asChild>
                <Link href={`/compare?ids=${selected.join(",")}`}>Compare {selected.length}</Link>
              </Button>
            ) : (
              <span className="text-sm text-steel">{selected.length} selected</span>
            )}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((venue) => (
              <div key={venue.slug}>
                <VenueCard venue={venue} />
                <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="size-5 accent-cobalt"
                    checked={selected.includes(venue.slug)}
                    disabled={!selected.includes(venue.slug) && selected.length >= 3}
                    onChange={(event) =>
                      setPicked(
                        event.target.checked
                          ? [...selected, venue.slug]
                          : selected.filter((s) => s !== venue.slug),
                      )
                    }
                  />
                  Compare {venue.name}
                </label>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
