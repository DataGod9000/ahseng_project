import Image from "next/image";
import Link from "next/link";
import { SaveButton } from "@/components/save-button";
import { fromPerGuest, photo, sgd, type Venue } from "@/data/venues";

/** Photo-first tile with no card chrome; copy sits on the image, bottom left. */
export function VenueCard({ venue }: { venue: Venue }) {
  const from = fromPerGuest(venue);
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-[32px] bg-soft">
      <Image
        src={photo(venue.photos[0])}
        alt=""
        fill
        sizes="(min-width: 1024px) 410px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/25 via-45% to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-xs font-bold">
          {venue.type} · {venue.area}
        </p>
        <h3 className="mt-1 text-2xl text-white">
          {/* The link stretches over the card; the save button sits above it. */}
          <Link href={`/venues/${venue.slug}`} className="after:absolute after:inset-0">
            {venue.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm">
          {venue.min}–{venue.max} guests · {from ? `from ${sgd(from)} per guest` : "on request"}
        </p>
      </div>
      <SaveButton slug={venue.slug} name={venue.name} className="absolute top-4 right-4 z-10" />
    </article>
  );
}
