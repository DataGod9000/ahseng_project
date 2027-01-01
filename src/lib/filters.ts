import type { Setting } from "@/data/venues";

// Shared by the server page and the client explorer, so it must not be a client module.
export type Filters = {
  q: string;
  types: string[];
  settings: Setting[];
  budget: string;
  fitsOnly: boolean;
};

export const emptyFilters: Filters = {
  q: "",
  types: [],
  settings: [],
  budget: "",
  fitsOnly: false,
};
