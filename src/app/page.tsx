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
      <section className="mx-auto max-w-[90rem] p-3 sm:p-5">
        <div className="relative flex min-h-[70vh] items-end overflow-hidden rounded-[32px]">
          <Image src={photo("aisle")} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/35 to-ink-deep/5" />
          <div className="relative p-6 pb-24 text-white sm:p-16 sm:pb-28">
            <p className="text-sm font-bold">Singapore wedding venues</p>
            <h1 className="mt-3 max-w-2xl text-4xl text-white sm:text-[64px]">
              Find the place where forever begins.
            </h1>
            <p className="mt-4 max-w-xl text-lg">
              Gardens, ballrooms and shophouses, with indicative prices you can compare side by
              side.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="light">
                <Link href="/venues">Explore venues</Link>
              </Button>
              <Button asChild variant="ghostLight">
                <Link href="/plan">Set your budget</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <form
        action="/venues"
        className="relative mx-auto -mt-16 grid max-w-5xl gap-4 rounded-2xl border border-hairline-soft bg-white p-6 shadow-lg max-lg:mx-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end"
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
        <Button type="submit" className="h-11">
          Search venues
        </Button>
      </form>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>Featured</p>
            <h2 className="mt-2 text-3xl sm:text-5xl">Venues couples are loving</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/venues">View all {venues.length}</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues
            .filter((v) => featured.includes(v.slug))
            .map((venue) => (
              <VenueCard key={venue.slug} venue={venue} />
            ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <p className={eyebrow}>Browse by style</p>
        <h2 className="mt-2 text-3xl sm:text-5xl">What does your day look like?</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map((style) => (
            <Link
              key={style.type}
              href={`/venues?type=${encodeURIComponent(style.type)}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-[32px]"
            >
              <Image
                src={photo(style.image)}
                alt=""
                fill
                sizes="(min-width: 1024px) 300px, 50vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/10" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-2xl text-white">{style.type}</h3>
                <p className="text-sm text-white/85">{style.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="grid items-center gap-8 rounded-[32px] bg-ink-deep p-6 text-white sm:p-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-white sm:text-5xl">Plan it together.</h2>
            <p className="mt-4 max-w-md text-white/85">
              Add your guest count and venue budget once, then see what each shortlisted venue might
              cost.
            </p>
            <Button asChild variant="light" className="mt-8">
              <Link href="/plan">Set our preferences</Link>
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={photo("hands")}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
