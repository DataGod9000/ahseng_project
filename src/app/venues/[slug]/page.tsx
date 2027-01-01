import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveButton } from "@/components/save-button";
import { Button } from "@/components/ui/button";
import { eyebrow } from "@/components/ui/styles";
import { findVenue, fromPerGuest, photo, priceLabel, sgd, venues } from "@/data/venues";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => venues.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findVenue((await params).slug)?.name ?? "Venue not found" };
}

export default async function VenuePage({ params }: Props) {
  const venue = findVenue((await params).slug);
  if (!venue) notFound();
  const from = fromPerGuest(venue);
  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
      <Link href="/venues" className="text-sm text-steel underline underline-offset-4">
        All venues
      </Link>
      <div className="mt-5 grid gap-3 md:h-[34rem] md:grid-cols-[2fr_1fr] md:grid-rows-2">
        {venue.photos.map((name, i) => (
          <div
            key={name}
            className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[4/3] md:row-span-2 md:aspect-auto" : "hidden md:block"}`}
          >
            <Image
              src={photo(name)}
              alt={`Illustrative photo ${i + 1} for ${venue.name}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 850px, 100vw" : "420px"}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <p className={eyebrow}>
            {venue.type} · {venue.area}
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{venue.name}</h1>
          <p className="mt-3 mb-8 text-2xl font-light text-charcoal">{venue.tagline}</p>
          <p className="text-lg leading-relaxed text-steel">{venue.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-hairline-soft py-6">
            <div>
              <dt className="text-sm text-steel">Capacity</dt>
              <dd className="text-xl font-medium">
                {venue.min}–{venue.max} guests
              </dd>
            </div>
            <div>
              <dt className="text-sm text-steel">Location</dt>
              <dd className="text-xl font-medium">{venue.area}</dd>
            </div>
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {venue.features.map((feature) => (
              <li key={feature} className="rounded-full bg-soft px-4 py-2 text-sm font-bold">
                {feature}
              </li>
            ))}
          </ul>

          <section aria-labelledby="packages" className="mt-12">
            <h2 id="packages" className="text-3xl">
              Packages
            </h2>
            <div className="mt-5 space-y-4">
              {venue.packages.map((p) => (
                <article key={p.name} className="rounded-2xl border border-hairline-soft p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl">{p.name}</h3>
                    <p className="text-lg font-bold text-ink-deep">{priceLabel(p)}</p>
                  </div>
                  {p.minimum && (
                    <p className="mt-1 text-sm text-steel">Minimum {p.minimum} guests</p>
                  )}
                  <ul className="mt-4 space-y-1 text-sm text-steel">
                    {p.inclusions.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm text-steel">
              Indicative, before GST and service charge. Sample data last updated 15 December 2026.
              Dates and availability are not confirmed.
            </p>
          </section>
        </div>

        <aside className="rounded-2xl border border-hairline-soft bg-white p-6 shadow-md lg:sticky lg:top-24">
          <p className="text-sm text-steel">{from ? "Packages from" : "Packages"}</p>
          <p className="text-3xl font-medium text-ink-deep">
            {from ? `${sgd(from)} per guest` : "Price on request"}
          </p>
          <Button asChild variant="buy" className="mt-5 w-full">
            <Link href={`/enquiry?venue=${venue.slug}`}>Enquire</Link>
          </Button>
          <SaveButton
            slug={venue.slug}
            name={venue.name}
            className="mt-3 h-12 w-full justify-center border-2 border-ink-deep/15"
          />
          <p className="mt-4 text-xs text-steel">An enquiry is not a booking.</p>
        </aside>
      </div>
    </div>
  );
}
