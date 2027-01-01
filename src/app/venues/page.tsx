import type { Metadata } from "next";
import { emptyFilters } from "@/lib/filters";
import { Explorer } from "./explorer";

export const metadata: Metadata = { title: "Wedding venues" };

export default async function VenuesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? params[key] : "");
  const guests = Number(one("guests")) || undefined;
  const initial = {
    ...emptyFilters,
    q: one("q"),
    types: one("type") ? [one("type")] : [],
    budget: one("budget"),
    fitsOnly: guests !== undefined,
  };
  return (
    <div className="shell pt-10">
      <h1>Wedding venues in Singapore</h1>
      <p className="mt-2 text-text-2">Each one priced for your guest count, before GST.</p>
      <Explorer key={JSON.stringify(params)} initial={initial} guests={guests} />
    </div>
  );
}
