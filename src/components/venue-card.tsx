import Image from "next/image";
import Link from "next/link";
import { SaveButton } from "@/components/save-button";
import { fromPerGuest, photo, sgd, type Venue } from "@/data/venues";

export function VenueCard({ venue }: { venue: Venue }) {
  const from = fromPerGuest(venue);
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-200">
        <Image
          src={photo(venue.photos[0])}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />
      </div>
      <p className="mt-4 text-xs tracking-[0.18em] text-stone-600 uppercase">
        {venue.type} · {venue.area}
      </p>
      <h3 className="mt-1 text-2xl">
        {/* The link stretches over the card; the save button sits above it. */}
        <Link href={`/venues/${venue.slug}`} className="after:absolute after:inset-0">
          {venue.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-stone-700">
        {venue.min}–{venue.max} guests · {from ? `from ${sgd(from)} per guest` : "price on request"}
      </p>
      <SaveButton slug={venue.slug} name={venue.name} className="absolute top-3 right-3 z-10" />
    </article>
  );
}
