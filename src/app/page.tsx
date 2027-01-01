import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "@/components/home/hero-search";
import { Button } from "@/components/ui/button";
import { VenueTile } from "@/components/venues/venue-tile";
import { photo, venues } from "@/data/venues";

const featured = ["fern-and-frond-garden", "marigold-grand-ballroom", "juniper-bay-resort"];

const styles = [
  { type: "Garden", image: "lawn-chairs", line: "Vows on the lawn", span: "lg:col-span-5" },
  { type: "Hotel ballroom", image: "ballroom", line: "The full banquet", span: "lg:col-span-7" },
  { type: "Restaurant", image: "restaurant", line: "Small guest list", span: "lg:col-span-7" },
  { type: "Resort", image: "shore", line: "By the sea", span: "lg:col-span-5" },
];

export default function HomePage() {
  return (
    <>
      <section className="shell grid gap-8 pt-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pt-12">
        <div className="order-2 lg:order-1">
          <h1 className="text-[clamp(2.5rem,1.6rem+3.6vw,4.25rem)] leading-[1.05]">
            Know what your wedding day will cost
          </h1>
          <p className="mt-5 mb-8 max-w-[46ch] text-lg text-text-2">
            Singapore venues, each priced for your own guest list, so you can choose together with
            real numbers.
          </p>
          <HeroSearch />
        </div>
        <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-(--radius-media) bg-sand lg:order-2 lg:aspect-[4/5] lg:max-h-[40rem] lg:w-full">
          <Image
            src={photo("horizon")}
            alt="A bride and groom walking hand in hand at golden hour"
            fill
            priority
            sizes="(min-width: 1024px) 570px, 100vw"
            className="object-cover object-bottom"
          />
        </div>
      </section>

      <section className="shell pt-16 lg:pt-24">
        <h2>Start with the kind of day you imagine</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {styles.map((style) => (
            <li key={style.type} className={style.span}>
              <Link href={`/venues?type=${encodeURIComponent(style.type)}`} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-(--radius-media) bg-sand lg:aspect-auto lg:h-72">
                  <Image
                    src={photo(style.image)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 700px, 50vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 font-display text-xl group-hover:underline">{style.type}</p>
                <p className="text-sm text-muted">{style.line}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pt-16 lg:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2>Three places to begin</h2>
          <Button asChild variant="secondary">
            <Link href="/venues">See all {venues.length} venues</Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {venues
            .filter((v) => featured.includes(v.slug))
            .map((venue) => (
              <VenueTile key={venue.slug} venue={venue} />
            ))}
        </div>
      </section>

      <section className="mt-16 bg-sage-tint py-16 lg:mt-24 lg:py-24">
        <div className="shell grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-(--radius-media) bg-sand">
            <Image
              src={photo("hands")}
              alt="A bride and groom holding hands"
              fill
              sizes="(min-width: 1024px) 570px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2>Put your favourites side by side</h2>
            <p className="mt-4 max-w-[48ch] text-text-2">
              Save the venues you both like, then compare capacity, inclusions and estimated cost on
              one page.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/compare">Compare venues</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/plan">Set your budget</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* The band above closes the page, so the footer sits flush against it. */}
      <div className="-mb-24" />
    </>
  );
}
