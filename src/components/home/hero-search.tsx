"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { venueTypes } from "@/components/filters/filter-panel";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { usePlan } from "@/lib/store";

/** Two questions, then venues already priced for the answer. */
export function HeroSearch() {
  const router = useRouter();
  const [plan, setPlan] = usePlan();
  const [guests, setGuests] = useState<string>();
  const [type, setType] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const count = Number(guests ?? plan.guests);
    setPlan({ ...plan, guests: count });
    const query = new URLSearchParams({ guests: String(count), ...(type && { type }) });
    router.push(`/venues?${query}`);
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-(--radius-media) border border-line bg-surface p-5 shadow-(--shadow-float) sm:grid-cols-[7rem_1fr_auto] sm:items-end"
    >
      <Input
        label="Guests"
        type="number"
        inputMode="numeric"
        min={10}
        max={500}
        required
        value={guests ?? plan.guests}
        onChange={(e) => setGuests(e.target.value)}
      />
      <Select label="Venue style" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Any style</option>
        {venueTypes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </Select>
      <Button type="submit">See venues</Button>
    </form>
  );
}
