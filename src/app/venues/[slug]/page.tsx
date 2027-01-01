import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CostPanel, Packages } from "@/components/venues/cost-panel";
import { Gallery } from "@/components/venues/gallery";
import { Facts } from "@/components/venues/venue-row";
import { findVenue, venues } from "@/data/venues";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => venues.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findVenue((await params).slug)?.name ?? "Venue not found" };
}

export default async function VenuePage({ params }: Props) {
  const venue = findVenue((await params).slug);
  if (!venue) notFound();
  return (
    <div className="shell pt-3">
      <Breadcrumbs
        trail={[
          ["/", "Home"],
          ["/venues", "Venues"],
        ]}
        current={venue.name}
      />
      <div className="mt-2">
        <Gallery photos={venue.photos} name={venue.name} />
      </div>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div>
          <h1>{venue.name}</h1>
          <p className="mt-1 mb-4 text-muted">{venue.area}, Singapore</p>
          <Facts venue={venue} />

          <section className="mt-8 border-t border-line pt-8">
            <h2>{venue.tagline}</h2>
            <p className="mt-4 max-w-[68ch] text-text-2">{venue.description}</p>
          </section>

          <section className="mt-12" aria-labelledby="packages">
            <h2 id="packages" className="mb-5">
              Packages
            </h2>
            <Packages venue={venue} />
            <p className="mt-3 text-sm text-muted">
              Sample prices before GST and service charge, last updated 15 December 2026. Dates and
              availability are not confirmed.
            </p>
          </section>

          <section className="mt-12" aria-labelledby="amenities">
            <h2 id="amenities" className="mb-5">
              Amenities
            </h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {venue.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check aria-hidden className="size-5 text-sage" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <CostPanel venue={venue} />
      </div>
    </div>
  );
}
