import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveButton } from "@/components/save-button";
import { Button } from "@/components/ui/button";
import { eyebrow } from "@/components/ui/styles";
import { findVenue, photo, priceLabel, venues } from "@/data/venues";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => venues.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findVenue((await params).slug)?.name ?? "Venue not found" };
}

export default async function VenuePage({ params }: Props) {
  const venue = findVenue((await params).slug);
  if (!venue) notFound();
  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
      <Link href="/venues" className="text-sm text-stone-600 underline underline-offset-4">
        All venues
      </Link>
      <div className="mt-5 grid gap-3 md:h-[34rem] md:grid-cols-[2fr_1fr] md:grid-rows-2">
        {venue.photos.map((name, i) => (
          <div
            key={name}
            className={`relative overflow-hidden rounded-2xl ${i === 0 ? "aspect-[4/3] md:row-span-2 md:aspect-auto" : "hidden md:block"}`}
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

      <div className="mt-10 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={eyebrow}>
            {venue.type} · {venue.area}
          </p>
          <h1 className="mt-3 text-5xl sm:text-6xl">{venue.name}</h1>
          <p className="mt-3 font-display text-2xl text-stone-600 italic">{venue.tagline}</p>
        </div>
        <div className="flex gap-3">
          <SaveButton
            slug={venue.slug}
            name={venue.name}
            className="h-12 border border-stone-300 px-6"
          />
          <Button asChild>
            <Link href={`/enquiry?venue=${venue.slug}`}>Enquire</Link>
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-lg leading-relaxed text-stone-700">{venue.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-stone-300 py-6">
            <div>
              <dt className="text-sm text-stone-600">Capacity</dt>
              <dd className="font-display text-2xl">
                {venue.min}–{venue.max} guests
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-600">Location</dt>
              <dd className="font-display text-2xl">{venue.area}</dd>
            </div>
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {venue.features.map((feature) => (
              <li key={feature} className="rounded-full bg-sage-100 px-4 py-2 text-sm">
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <section aria-labelledby="packages">
          <h2 id="packages" className="text-3xl">
            Packages
          </h2>
          <div className="mt-5 space-y-4">
            {venue.packages.map((p) => (
              <article key={p.name} className="rounded-2xl border border-stone-200 bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl">{p.name}</h3>
                  <p className="text-lg font-medium text-sage-700">{priceLabel(p)}</p>
                </div>
                {p.minimum && (
                  <p className="mt-1 text-sm text-stone-600">Minimum {p.minimum} guests</p>
                )}
                <ul className="mt-4 space-y-1 text-sm text-stone-700">
                  {p.inclusions.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-stone-600">
            Indicative, before GST and service charge. Sample data last updated 15 December 2026.
            Dates and availability are not confirmed.
          </p>
        </section>
      </div>
    </div>
  );
}
