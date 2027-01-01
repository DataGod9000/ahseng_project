import type { Metadata } from "next";
import Image from "next/image";
import { eyebrow } from "@/components/ui/styles";
import { photo } from "@/data/venues";
import { Preferences } from "./preferences";

export const metadata: Metadata = { title: "Our plan" };

export default function PlanPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-12 sm:px-8 lg:grid-cols-2">
      <div>
        <p className={eyebrow}>Preferences</p>
        <h1 className="mt-2 text-3xl sm:text-5xl">Our wedding plan</h1>
        <p className="mt-4 mb-8 text-steel">A few details help us show what fits.</p>
        <Preferences />
      </div>
      <div className="relative hidden overflow-hidden rounded-3xl lg:block">
        <Image src={photo("bouquet")} alt="" fill sizes="600px" className="object-cover" />
      </div>
    </div>
  );
}
