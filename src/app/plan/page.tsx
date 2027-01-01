import type { Metadata } from "next";
import { Preferences } from "./preferences";

export const metadata: Metadata = { title: "Our plan" };

export default function PlanPage() {
  return (
    <div className="shell pt-10">
      <h1>Our wedding plan</h1>
      <p className="mt-2 text-text-2">These numbers price every venue on the site.</p>
      <Preferences />
    </div>
  );
}
