import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ShopGrid from "@/components/shop-grid";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop face, hair and body care made in our Tema laboratory. Add to cart, checkout, and place your order online.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <Suspense fallback={<div className="page py-16 text-sm text-muted-foreground">Loading products...</div>}><ShopGrid /></Suspense>

      <section className="bg-background">
        <div className="px-4 pb-16 sm:px-6 md:pb-20">
          <p className="max-w-[62ch] border-t border-mist pt-6 text-sm text-muted-foreground">
            Prices in Ghana cedis. Delivery is confirmed after checkout. For wholesale, pharmacy, or stockist orders, get in touch through the{" "}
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
