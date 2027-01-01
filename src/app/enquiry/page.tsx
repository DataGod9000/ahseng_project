import type { Metadata } from "next";
import Image from "next/image";
import { eyebrow } from "@/components/ui/styles";
import { findVenue, photo } from "@/data/venues";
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
    <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-12 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className={eyebrow}>Say hello</p>
        <h1 className="mt-2 mb-8 text-3xl sm:text-5xl">Venue enquiry</h1>
        <EnquiryForm key={slug} initial={slug} />
      </div>
      <div className="relative hidden overflow-hidden rounded-3xl lg:block">
        <Image
          src={photo(findVenue(slug)?.photos[0] ?? "long-table")}
          alt=""
          fill
          sizes="550px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
