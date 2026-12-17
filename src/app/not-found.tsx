import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-background">
      <div className="page py-20 md:py-28">
        <h1 className="max-w-[14ch] text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.02]">
          Page not found
        </h1>
        <p className="mt-5 max-w-[50ch] text-lg text-muted-foreground">
          The page you are looking for does not exist or has moved. The shop,
          services, and contact pages are all one click away.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/shop">Browse the shop</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/track-order">Track an order</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
