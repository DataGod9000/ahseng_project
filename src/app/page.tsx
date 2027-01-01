import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { eyebrow, field, label } from "@/components/ui/styles";
import { VenueCard } from "@/components/venue-card";
import { photo, venues } from "@/data/venues";

const featured = ["fern-and-frond-garden", "marigold-grand-ballroom", "juniper-bay-resort"];

const styles = [
  { type: "Garden", image: "lawn-chairs", line: "Open skies and green lawns" },
  { type: "Hotel ballroom", image: "ballroom", line: "The grand banquet" },
  { type: "Restaurant", image: "restaurant", line: "Small, delicious, personal" },
  { type: "Resort", image: "shore", line: "Vows by the sea" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden">
        <Image
          src={photo("horizon")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover saturate-150 sepia-[.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/45" />
        <div className="relative px-5 py-24 text-center text-white">
          <p className="text-xs tracking-[0.35em] uppercase">Singapore wedding venues</p>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl sm:text-7xl">
            Find the place where <em>forever</em> begins
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/90">
            Gardens, ballrooms and hidden shophouses, with honest indicative prices you can compare
            side by side.
          </p>
        </div>
      </section>

      <form
        action="/venues"
        className="relative mx-auto -mt-16 grid max-w-5xl gap-4 rounded-3xl bg-ivory p-6 shadow-xl max-lg:mx-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end"
      >
        <label className={label}>
          Where or what
          <input name="q" placeholder="Sentosa, garden…" className={field} />
        </label>
        <label className={label}>
          Guests
          <input name="guests" type="number" min="1" placeholder="120" className={field} />
        </label>
        <label className={label}>
          Up to, per guest
          <select name="budget" className={field} defaultValue="">
            <option value="">Any budget</option>
            <option value="100">S$100</option>
            <option value="140">S$140</option>
            <option value="180">S$180</option>
          </select>
        </label>
        <Button type="submit">Search venues</Button>
      </form>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>Featured</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Venues couples are loving</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/venues">View all {venues.length}</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {venues
            .filter((v) => featured.includes(v.slug))
            .map((venue) => (
              <VenueCard key={venue.slug} venue={venue} />
            ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <p className={eyebrow}>Browse by style</p>
        <h2 className="mt-3 text-4xl sm:text-5xl">What does your day look like?</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map((style) => (
            <Link
              key={style.type}
              href={`/venues?type=${encodeURIComponent(style.type)}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={photo(style.image)}
                alt=""
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="text-2xl">{style.type}</h3>
                <p className="text-sm text-white/85">{style.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
          <Image
            src={photo("hands")}
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className={eyebrow}>Plan together</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Tell us about your day</h2>
          <p className="mt-5 max-w-md text-stone-700">
            Add your guest count and venue budget once. We show what each shortlisted venue might
            cost, so the conversation at home starts with numbers.
          </p>
          <Button asChild className="mt-8">
            <Link href="/plan">Set our preferences</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
