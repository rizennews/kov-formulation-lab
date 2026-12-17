"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-background">
      <div className="page py-20 md:py-28">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Error 500</p>
        <h1 className="mt-4 max-w-[14ch] text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.02]">
          Something went wrong
        </h1>
        <p className="mt-5 max-w-[50ch] text-lg text-muted-foreground">
          We couldn’t load this page right now. Please try again, or head back to the shop.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button size="lg" onClick={reset}>Try again</Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
