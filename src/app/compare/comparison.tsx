"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { FitNotes, headline, priceText } from "@/components/venues/estimate";
import { estimate, findVenue, photo, priceLabel, sgd, type Venue } from "@/data/venues";
import { usePlan, useShortlist } from "@/lib/store";

const sample = ["fern-and-frond-garden", "marigold-grand-ballroom", "juniper-bay-resort"];

export function Comparison({ ids }: { ids: string[] }) {
  const [saved] = useShortlist();
  const [plan] = usePlan();
  const chosen = ids.length ? ids : saved.length >= 2 ? saved : sample;
  const columns = [...new Set(chosen)]
    .map(findVenue)
    .filter((v): v is Venue => v !== undefined)
    .slice(0, 3);
  const isSample = !ids.length && saved.length < 2;

  const rows: [string, (v: Venue) => ReactNode][] = [
    [
      `Estimate for ${plan.guests}`,
      (v) => {
        const best = headline(v, plan.guests);
        return (
          <>
            <p className="price">{priceText(v, best?.total, plan.guests)}</p>
            {best && <p className="text-sm text-muted">{best.pack.name}</p>}
            <FitNotes venue={v} total={best?.total} guests={plan.guests} budget={plan.budget} />
          </>
        );
      },
    ],
    ["Location", (v) => `${v.area}, Singapore`],
    ["Capacity", (v) => `${v.min}–${v.max} guests`],
    ["Style and setting", (v) => `${v.type}. ${v.setting}.`],
    [
      "Packages and inclusions",
      (v) =>
        v.packages.map((p) => {
          const total = plan.guests > v.max ? undefined : estimate(p, plan.guests);
          return (
            <div key={p.name} className="mb-4 last:mb-0">
              <p className="font-bold">{p.name}</p>
              <p className="text-sm">{priceLabel(p)}</p>
              {total !== undefined && p.basis === "per-person" && (
                <p className="text-sm">
                  {sgd(total)} for {Math.max(plan.guests, p.minimum ?? 0)}
                </p>
              )}
              <p className="text-sm text-muted">{p.inclusions.join(", ")}</p>
            </div>
          );
        }),
    ],
    ["Amenities", (v) => v.features.join(", ")],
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
      <p className="mt-2 text-text-2">
        {isSample ? "A sample comparison. Save two or more venues to compare your own. " : ""}
        Priced for {plan.guests} guests against a {sgd(plan.budget)} budget.{" "}
        <Link href="/plan" className="underline">
          Change
        </Link>
      </p>
      <table className="mt-8 w-full table-fixed border-collapse text-left text-sm sm:text-base">
        <caption className="sr-only">Side-by-side venue comparison</caption>
        <colgroup>
          <col className="hidden w-44 md:table-column" />
          {columns.map((v) => (
            <col key={v.slug} />
          ))}
        </colgroup>
        <thead className="sticky top-16 z-10 bg-ivory">
          <tr>
            <td className="hidden border-b border-line md:table-cell" />
            {columns.map((v) => (
              <th
                key={v.slug}
                scope="col"
                className="border-b border-line px-1.5 py-3 align-top font-normal sm:px-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-control) bg-sand md:aspect-[2/1]">
                  <Image
                    src={photo(v.photos[0])}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 340px, 50vw"
                    className="object-cover"
                  />
                </div>
                <Link
                  href={`/venues/${v.slug}`}
                  className="mt-2 block font-display text-base leading-tight hover:underline sm:text-xl"
                >
                  {v.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([title, cell]) => (
            <Fragment key={title}>
              {/* Small screens: the attribute name sits above its values. */}
              <tr className="md:hidden">
                <th colSpan={columns.length} scope="colgroup" className="px-1.5 pt-5 font-bold">
                  {title}
                </th>
              </tr>
              <tr className="border-b border-line align-top">
                <th scope="row" className="hidden py-5 pr-4 font-bold md:table-cell">
                  {title}
                </th>
                {columns.map((v) => (
                  <td key={v.slug} className="px-1.5 py-3 break-words sm:px-3 md:py-5">
                    {cell(v)}
                  </td>
                ))}
              </tr>
            </Fragment>
          ))}
          <tr>
            <td className="hidden md:table-cell" />
            {columns.map((v) => (
              <td key={v.slug} className="px-1.5 py-5 sm:px-3">
                <Button asChild variant="secondary" size="small">
                  <Link href={`/enquiry?venue=${v.slug}`}>
                    Enquire<span className="sr-only"> about {v.name}</span>
                  </Link>
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </>
  );
}
