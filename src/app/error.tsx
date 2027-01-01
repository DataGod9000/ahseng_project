"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell py-24 text-center" role="alert">
      <h1>This page did not load</h1>
      <p className="mt-3 text-text-2">Your saved venues are safe. Try loading it again.</p>
      <Button className="mt-8" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
