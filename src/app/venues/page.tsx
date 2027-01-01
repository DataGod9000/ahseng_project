import type { Metadata } from "next";
import { eyebrow } from "@/components/ui/styles";
import { Explorer } from "./explorer";

export const metadata: Metadata = { title: "Venues" };

export default async function VenuesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? params[key] : "");
  const initial = { q: one("q"), type: one("type"), guests: one("guests"), budget: one("budget") };
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <p className={eyebrow}>Discover</p>
      <h1 className="mt-2 text-3xl sm:text-5xl">Wedding venues in Singapore</h1>
      <Explorer key={JSON.stringify(initial)} initial={initial} />
    </div>
  );
}
