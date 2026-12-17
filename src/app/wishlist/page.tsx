"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";
import { slugify } from "@/lib/shop";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { items, toggle } = useWishlist();
  const { addItem } = useCart();

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Wishlist</p>
        <h1 className="mt-3 font-display text-4xl">Saved products</h1>
        <p className="mt-3 text-sm text-muted-foreground">Your favorite products, saved on this device.</p>

        {items.length === 0 ? (
          <div className="mt-12 border border-mist p-10 text-center">
            <Heart className="mx-auto size-8 text-olive" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl">No saved products yet</p>
            <p className="mt-2 text-sm text-muted-foreground">Browse the shop and save products you love.</p>
            <Button asChild className="mt-6"><Link href="/shop">Shop now</Link></Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => {
              const slug = slugify(product.name);
              return (
                <article key={slug} className="group">
                  <Link href={`/shop/${slug}`} className="block">
                    <div className="relative aspect-[4/5] overflow-hidden border border-mist bg-card">
                      <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-6" />
                    </div>
                  </Link>
                  <h2 className="mt-4 font-display text-[1.4rem] leading-snug"><Link href={`/shop/${slug}`}>{product.name}</Link></h2>
                  <p className="mt-1 text-sm font-semibold">{product.price}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.inStock === false ? (
                      <Button variant="outline" asChild><Link href={`/shop/${slug}`}>View product</Link></Button>
                    ) : (
                      <Button onClick={() => addItem(product, 1)}><ShoppingBag className="size-4" aria-hidden="true" />Add to cart</Button>
                    )}
                    <Button variant="outline" onClick={() => toggle(product)}>Remove</Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
