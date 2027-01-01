import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="px-5 py-32 text-center">
      <h1 className="text-5xl">We couldn&apos;t find that page</h1>
      <Button asChild className="mt-8">
        <Link href="/venues">Browse venues</Link>
      </Button>
    </div>
  );
}
