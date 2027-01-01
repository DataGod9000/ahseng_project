"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { estimate, findVenue, photo, priceLabel, sgd, type Venue } from "@/data/venues";
import { usePlan, useShortlist } from "@/lib/store";

const sample = ["fern-and-frond-garden", "marigold-grand-ballroom", "juniper-bay-resort"];

export function Comparison({ ids }: { ids: string[] }) {
  const [saved] = useShortlist();
  const [plan] = usePlan();
  const chosen = ids.length ? ids : saved.length >= 2 ? saved : sample;
  const columns = chosen
    .map(findVenue)
    .filter((v): v is Venue => v !== undefined)
    .slice(0, 3);
  const isSample = !ids.length && saved.length < 2;

  const rows: [string, (v: Venue) => React.ReactNode][] = [
    ["Style", (v) => v.type],
    ["Location", (v) => v.area],
    [
      "Capacity",
      (v) => (
        <>
          {v.min}–{v.max}
          {(plan.guests < v.min || plan.guests > v.max) && (
            <span className="mt-1 block text-sm text-amber-800">
              Does not fit {plan.guests} guests
            </span>
          )}
        </>
      ),
    ],
    [
      `Packages, estimated for ${plan.guests}`,
      (v) =>
        v.packages.map((p) => {
          const total = estimate(p, plan.guests);
          return (
            <div key={p.name} className="mb-5 last:mb-0">
              <p className="text-sm text-stone-600">
                {p.name} · {priceLabel(p)}
              </p>
              <p className="font-display text-3xl">
                {total === undefined ? "On request" : sgd(total)}
              </p>
              <p className="text-sm text-stone-600">{p.inclusions.join(", ")}</p>
              {total !== undefined && total > plan.budget && (
                <p className="text-sm text-amber-800">{sgd(total - plan.budget)} over budget</p>
              )}
              {p.minimum && plan.guests < p.minimum && (
                <p className="text-sm text-amber-800">Charged at {p.minimum}-guest minimum</p>
              )}
            </div>
          );
        }),
    ],
    ["Highlights", (v) => v.features.join(" · ")],
  ];

  if (columns.length === 0) {
    return (
      <p className="mt-8">
        Those venues could not be found.{" "}
        <Link href="/venues" className="underline">
          Browse venues
        </Link>
      </p>
    );
  }

  return (
    <>
      <p className="mt-4 text-stone-600">
        {isSample
          ? "Showing a sample comparison. Save two or more venues to compare your own."
          : `Based on ${plan.guests} guests and a ${sgd(plan.budget)} venue budget.`}{" "}
        <Link href="/plan" className="underline underline-offset-4">
          Change
        </Link>
      </p>
      <div
        className="mt-8 overflow-x-auto"
        role="region"
        aria-label="Venue comparison table"
        tabIndex={0}
      >
        <table className="w-full min-w-[42rem] table-fixed border-collapse text-left">
          <thead>
            <tr>
              <td className="w-36" />
              {columns.map((v) => (
                <th key={v.slug} scope="col" className="px-3 pb-5 align-top font-normal">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={photo(v.photos[0])}
                      alt=""
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                  </div>
                  <Link href={`/venues/${v.slug}`} className="mt-3 block font-display text-2xl">
                    {v.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([title, cell]) => (
              <tr key={title} className="border-t border-stone-300 align-top">
                <th
                  scope="row"
                  className="py-5 pr-3 text-xs font-medium tracking-[0.15em] text-stone-600 uppercase"
                >
                  {title}
                </th>
                {columns.map((v) => (
                  <td key={v.slug} className="px-3 py-5">
                    {cell(v)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-stone-300">
              <td />
              {columns.map((v) => (
                <td key={v.slug} className="px-3 py-5">
                  <Button asChild variant="outline">
                    <Link href={`/enquiry?venue=${v.slug}`}>Enquire</Link>
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
