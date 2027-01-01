import type { Metadata } from "next";
import { Comparison } from "./comparison";

export const metadata: Metadata = { title: "Compare venues" };

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string | string[] }>;
}) {
  const { ids } = await searchParams;
  return (
    <div className="shell pt-10">
      <h1>Compare venues</h1>
      <Comparison ids={typeof ids === "string" ? ids.split(",") : []} />
    </div>
  );
}
