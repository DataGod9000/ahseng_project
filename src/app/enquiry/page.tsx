import type { Metadata } from "next";
import { EnquiryForm } from "./form";

export const metadata: Metadata = { title: "Enquire" };

export default async function EnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ venue?: string | string[] }>;
}) {
  const { venue } = await searchParams;
  const slug = typeof venue === "string" ? venue : "";
  return (
    <div className="shell pt-10">
      <h1>Ask a venue</h1>
      <EnquiryForm key={slug} initial={slug} />
    </div>
  );
}
