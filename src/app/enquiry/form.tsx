"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { field, label } from "@/components/ui/styles";
import { findVenue, venues } from "@/data/venues";
import { usePlan } from "@/lib/store";

export function EnquiryForm({ initial }: { initial: string }) {
  const [plan] = usePlan();
  const [slug, setSlug] = useState(findVenue(initial)?.slug ?? venues[0].slug);
  const [sent, setSent] = useState(false);
  const venue = findVenue(slug)!;

  function submit(event: FormEvent) {
    event.preventDefault();
    setSent(true);
    window.scrollTo({ top: 0 });
  }

  if (sent) {
    return (
      <div role="status" className="rounded-3xl bg-soft p-8">
        <h2 className="text-3xl">This is where your confirmation appears</h2>
        <p className="mt-3">
          Prototype only: <strong>nothing was sent</strong> to {venue.name}. No booking has been
          made.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/shortlist">Back to shortlist</Link>
          </Button>
          <Button variant="outline" onClick={() => setSent(false)}>
            Edit enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className={`${label} sm:col-span-2`}>
        Venue
        <select value={slug} onChange={(e) => setSlug(e.target.value)} className={field}>
          {venues.map((v) => (
            <option key={v.slug} value={v.slug}>
              {v.name}
            </option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Package
        <select className={field} key={slug}>
          <option>Not sure yet</option>
          {venue.packages.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Wedding date
        <input
          type="date"
          required
          key={`d-${plan.date}`}
          defaultValue={plan.date}
          className={field}
        />
      </label>
      <label className={label}>
        Guests
        <input
          type="number"
          min="1"
          required
          key={`g-${plan.guests}`}
          defaultValue={plan.guests}
          className={field}
        />
      </label>
      <label className={label}>
        Your name
        <input required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Email
        <input type="email" required autoComplete="email" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Message
        <textarea
          rows={5}
          placeholder="Tell the venue about your day…"
          className={`${field} h-auto py-3`}
        />
      </label>
      <div className="sm:col-span-2">
        <Button type="submit" variant="buy">
          Preview enquiry
        </Button>
        <p className="mt-3 text-sm text-steel">Prototype: nothing is sent or stored.</p>
      </div>
    </form>
  );
}
