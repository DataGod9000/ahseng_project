"use client";

import { CircleCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/field";
import { Estimate } from "@/components/venues/estimate";
import { findVenue, photo, venues } from "@/data/venues";
import { usePlan } from "@/lib/store";

type Errors = Partial<Record<"name" | "email" | "date" | "guests", string>>;

function validate(data: Record<string, string>): Errors {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Singapore" }).format(new Date());
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Tell the venue who you are.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter an email address.";
  if (!data.date) errors.date = "Choose a date, even a tentative one.";
  else if (data.date < today) errors.date = "Choose a date from today onwards.";
  if (!(Number(data.guests) > 0)) errors.guests = "Enter your guest count.";
  return errors;
}

export function EnquiryForm({ initial }: { initial: string }) {
  const [plan] = usePlan();
  const [slug, setSlug] = useState(findVenue(initial)?.slug ?? venues[0].slug);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const venue = findVenue(slug)!;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    setSent(true);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
      <aside aria-label="Chosen venue" className="lg:order-2 lg:sticky lg:top-24">
        <div className="relative aspect-[3/2] overflow-hidden rounded-(--radius-media) bg-sand">
          <Image
            src={photo(venue.photos[0])}
            alt=""
            fill
            sizes="(min-width: 1024px) 352px, 100vw"
            className="object-cover"
          />
        </div>
        <h2 className="mt-4 mb-3">{venue.name}</h2>
        <Estimate venue={venue} />
      </aside>

      {sent ? (
        <div role="status" className="rounded-(--radius-media) bg-sage-tint p-8">
          <CircleCheck aria-hidden className="size-8 text-success" />
          <h2 className="mt-3">Prototype: nothing was sent</h2>
          <p className="mt-3 max-w-[52ch]">
            In the finished product, your confirmation for {venue.name} would appear here. An
            enquiry is not a booking.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/shortlist">Go to shortlist</Link>
            </Button>
            <Button variant="secondary" onClick={() => setSent(false)}>
              Back to the form
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Venue"
            name="venue"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="sm:col-span-2"
          >
            {venues.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.name}
              </option>
            ))}
          </Select>
          <Input label="Your name" name="name" autoComplete="name" error={errors.name} />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
          <Input
            key={`date-${plan.date}`}
            label="Wedding date"
            name="date"
            type="date"
            defaultValue={plan.date}
            error={errors.date}
          />
          <Input
            key={`guests-${plan.guests}`}
            label="Guests"
            name="guests"
            type="number"
            inputMode="numeric"
            defaultValue={plan.guests}
            error={errors.guests}
          />
          <Textarea
            label="Message (optional)"
            name="message"
            rows={5}
            placeholder="What would you like to know?"
            className="sm:col-span-2"
          />
          <div className="sm:col-span-2">
            <Button type="submit">Preview enquiry</Button>
            <p className="mt-3 text-sm text-muted">Prototype: nothing is sent or stored.</p>
          </div>
        </form>
      )}
    </div>
  );
}
