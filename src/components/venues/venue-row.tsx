import { Building2, Trees, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Estimate } from "@/components/venues/estimate";
import { SaveButton } from "@/components/venues/save-button";
import { photo, type Venue } from "@/data/venues";

export function Facts({ venue }: { venue: Venue }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
      {[
        [Users, `${venue.min}–${venue.max} guests`],
        [Building2, venue.type],
        [Trees, venue.setting],
      ].map(([Icon, text]) => {
        const Glyph = Icon as typeof Users;
        return (
          <li key={text as string} className="flex items-center gap-1.5">
            <Glyph aria-hidden className="size-4 text-sage" />
            {text as string}
          </li>
        );
      })}
    </ul>
  );
}

/** Rows keep facts and costs aligned, so venues can be compared while scrolling. */
export function VenueRow({ venue, footer }: { venue: Venue; footer?: ReactNode }) {
  return (
    <article className="border-b border-line py-8 first:pt-2">
      <div className="grid gap-5 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_12rem]">
        <div className="group relative self-start">
          <Link href={`/venues/${venue.slug}`} tabIndex={-1} aria-hidden>
            <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-media) bg-sand">
              <Image
                src={photo(venue.photos[0])}
                alt=""
                fill
                sizes="(min-width: 768px) 300px, 100vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
          <SaveButton slug={venue.slug} name={venue.name} className="absolute top-3 right-3" />
        </div>
        <div className="space-y-2">
          <h3>
            <Link href={`/venues/${venue.slug}`} className="block py-1 hover:underline">
              {venue.name}
            </Link>
          </h3>
          <p className="text-sm text-muted">{venue.area}, Singapore</p>
          <Facts venue={venue} />
          <p className="max-w-[52ch] text-text-2">{venue.tagline}.</p>
        </div>
        <div className="md:col-start-2 lg:col-start-auto lg:border-l lg:border-line lg:pl-6">
          <Estimate venue={venue} />
        </div>
      </div>
      {footer && <div className="mt-4">{footer}</div>}
    </article>
  );
}
