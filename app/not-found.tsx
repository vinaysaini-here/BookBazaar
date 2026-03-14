import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-3 font-serif text-5xl">This page does not exist</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        The requested marketplace resource could not be found. Return to the main catalog and continue browsing.
      </p>
      <Button asChild className="mt-8">
        <Link href="/explore">Back to explore</Link>
      </Button>
    </div>
  );
}
