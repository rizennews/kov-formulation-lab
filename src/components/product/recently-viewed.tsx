"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { shopProducts } from "@/data/site";
import { slugify } from "@/lib/shop";
import { store } from "@/lib/store";

export default function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const [items, setItems] = useState<typeof shopProducts>([]);

  useEffect(() => {
    store.addRecentlyViewed(currentSlug);
    const slugs = store.getRecentlyViewed().filter((s) => s !== currentSlug);
    setItems(shopProducts.filter((p) => slugs.includes(slugify(p.name))).slice(0, 4));
  }, [currentSlug]);

  if (items.length === 0) return null;

  return (
    <div className="mt-16 border-t border-mist pt-10">
      <h2 className="font-display text-3xl">Recently viewed</h2>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => {
          const slug = slugify(p.name);
          return (
            <Link key={slug} href={`/shop/${slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden border border-mist bg-card">
                <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-6 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-3 font-display text-xl">{p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.price}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
