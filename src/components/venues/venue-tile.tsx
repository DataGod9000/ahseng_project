import Image from "next/image";
import Link from "next/link";
import { Estimate } from "@/components/venues/estimate";
import { SaveButton } from "@/components/venues/save-button";
import { photo, type Venue } from "@/data/venues";

export function VenueTile({ venue }: { venue: Venue }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-(--radius-media) bg-sand">
        <Image
          src={photo(venue.photos[0])}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4">
        {/* The link covers the tile; the save button sits above it. */}
        <Link href={`/venues/${venue.slug}`} className="after:absolute after:inset-0">
          {venue.name}
        </Link>
      </h3>
      <p className="mt-1 mb-3 text-sm text-muted">
        {venue.type} in {venue.area}, {venue.min}–{venue.max} guests
      </p>
      <Estimate venue={venue} />
      <SaveButton slug={venue.slug} name={venue.name} className="absolute top-3 right-3 z-10" />
    </article>
  );
}
