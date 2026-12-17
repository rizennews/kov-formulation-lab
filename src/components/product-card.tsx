"use client";

import Image from "next/image";
import Link from "next/link";
import type { ShopProduct } from "@/data/site";
import { slugify } from "@/lib/shop";
import { useCart } from "@/lib/cart";
import { useRouter } from "next/navigation";

export default function ProductCard({ product }: { product: ShopProduct }) {
  const slug = slugify(product.name);
  const { addItem } = useCart();
  const router = useRouter();
  const outOfStock = product.inStock === false;

  return (
    <div className="group block">
      <Link href={`/shop/${slug}`} className="block outline-none">
        <div className="relative aspect-[4/5] overflow-hidden border border-mist bg-card transition-transform duration-200 group-hover:-translate-y-1">
          <Image
            src={product.image}
            alt={`${product.name} ${product.descriptor}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
          {(product.badge || outOfStock) && (
            <span className="absolute top-3 left-3 rounded-sm bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
              {outOfStock ? "Out of stock" : product.badge}
            </span>
          )}
        </div>
      </Link>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-olive uppercase">{product.category}</p>
          <h3 className="mt-1 font-display text-[1.4rem] leading-snug font-medium">
            <Link href={`/shop/${slug}`} className="hover:underline hover:underline-offset-4">{product.name}</Link>
          </h3>
        </div>
        <span className="shrink-0 text-sm font-semibold">{product.price}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {outOfStock ? (
          <Link href={`/shop/${slug}`} className="text-sm underline decoration-mist underline-offset-4 hover:decoration-olive">Notify me</Link>
        ) : (
          <>
            <button type="button" onClick={() => addItem(product, 1)} className="text-sm underline decoration-mist underline-offset-4 transition hover:decoration-olive">Add to cart</button>
            <button type="button" onClick={() => { addItem(product, 1); router.push('/checkout'); }} className="text-sm font-medium underline decoration-mist underline-offset-4 transition hover:decoration-olive">Buy now</button>
          </>
        )}
        <Link href={`/shop/${slug}`} className="text-sm text-muted-foreground underline decoration-mist underline-offset-4 hover:text-foreground hover:decoration-olive">View details</Link>
      </div>
    </div>
  );
}
