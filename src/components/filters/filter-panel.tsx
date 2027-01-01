"use client";

import { Input, Select } from "@/components/ui/field";
import { venues, type Setting } from "@/data/venues";
import type { Filters } from "@/lib/filters";

export const venueTypes = [...new Set(venues.map((v) => v.type))].sort();
const settings: Setting[] = ["Indoor", "Outdoor", "Indoor and outdoor"];

function Checks<T extends string>({
  legend,
  options,
  selected,
  onChange,
}: {
  legend: string;
  options: T[];
  selected: T[];
  onChange: (next: T[]) => void;
}) {
  return (
    <fieldset className="border-t border-line pt-4">
      <legend className="float-left mb-1 w-full text-base font-bold">{legend}</legend>
      {options.map((option) => (
        <label key={option} className="clear-left flex min-h-11 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            className="size-5 accent-forest"
            checked={selected.includes(option)}
            onChange={(e) =>
              onChange(
                e.target.checked ? [...selected, option] : selected.filter((s) => s !== option),
              )
            }
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

export function FilterPanel({
  filters,
  onChange,
  guests,
  onGuests,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  guests: number;
  onGuests: (guests: number) => void;
}) {
  const patch = (next: Partial<Filters>) => onChange({ ...filters, ...next });
  return (
    <div className="space-y-5">
      <Input
        label="Name or area"
        type="search"
        value={filters.q}
        onChange={(e) => patch({ q: e.target.value })}
        placeholder="Sentosa, Dempsey…"
      />
      <div>
        <Input
          label="Your guests"
          type="number"
          inputMode="numeric"
          min={1}
          value={guests || ""}
          onChange={(e) => onGuests(Number(e.target.value))}
        />
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input
            type="checkbox"
            className="size-5 accent-forest"
            checked={filters.fitsOnly}
            onChange={(e) => patch({ fitsOnly: e.target.checked })}
          />
          Only venues that fit
        </label>
      </div>
      <Select
        label="Meal price per guest"
        value={filters.budget}
        onChange={(e) => patch({ budget: e.target.value })}
      >
        <option value="">Any price</option>
        <option value="100">Up to S$100</option>
        <option value="140">Up to S$140</option>
        <option value="180">Up to S$180</option>
      </Select>
      <Checks
        legend="Venue style"
        options={venueTypes}
        selected={filters.types}
        onChange={(types) => patch({ types })}
      />
      <Checks
        legend="Setting"
        options={settings}
        selected={filters.settings}
        onChange={(next) => patch({ settings: next })}
      />
    </div>
  );
}
