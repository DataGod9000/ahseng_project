"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Prototype-only persistence in the browser. No data leaves the device.
const EVENT = "ws-store";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useStored<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null,
  );
  const value = useMemo<T>(() => (raw ? (JSON.parse(raw) as T) : fallback), [raw, fallback]);
  const set = useCallback(
    (next: T) => {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );
  return [value, set] as const;
}

const NONE: string[] = [];
export const useShortlist = () => useStored("ws-shortlist", NONE);

export type Plan = { date: string; guests: number; budget: number; style: string; area: string };
export const defaultPlan: Plan = {
  date: "",
  guests: 120,
  budget: 25000,
  style: "Any",
  area: "Any",
};
export const usePlan = () => useStored("ws-plan", defaultPlan);
