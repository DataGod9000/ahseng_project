import type { Metadata } from "next";
import { eyebrow } from "@/components/ui/styles";
import { Comparison } from "./comparison";

export const metadata: Metadata = { title: "Compare" };

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string | string[] }>;
}) {
  const { ids } = await searchParams;
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <p className={eyebrow}>Side by side</p>
      <h1 className="mt-2 text-3xl sm:text-5xl">Compare venues</h1>
      <Comparison ids={typeof ids === "string" ? ids.split(",") : []} />
    </div>
  );
}
