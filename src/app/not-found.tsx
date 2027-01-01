import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell py-24 text-center">
      <h1>We could not find that page</h1>
      <Button asChild className="mt-8">
        <Link href="/venues">Browse venues</Link>
      </Button>
    </div>
  );
}
