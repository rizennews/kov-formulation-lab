import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/shop-grid";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop face, hair and body care made in our Tema laboratory, or start a private-label run from 50 units. Orders are fulfilled through our external store.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <ShopGrid />

      <section className="bg-background">
        <div className="px-4 pb-16 sm:px-6 md:pb-20">
          <p className="max-w-[62ch] border-t border-mist pt-6 text-sm text-muted-foreground">
            Prices in Ghana cedis. Stock and delivery are confirmed on the
            store. For wholesale, pharmacy, or stockist orders, get in touch
            through the{" "}
            <Link href="/contact" className="text-link">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
