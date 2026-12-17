"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { ShopProduct } from "@/data/site";

export default function StickyProductBar({ product }: { product: ShopProduct }) {
  const { addItem } = useCart();
  const [show, setShow] = useState(false);
  const [added, setAdded] = useState(false);
  const outOfStock = product.inStock === false;

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-mist bg-background/95 backdrop-blur transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <div className="page flex items-center justify-between gap-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden bg-card">
            <Image src={product.image} alt={product.name} fill sizes="48px" className="object-contain p-1" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="text-xs text-muted-foreground">{product.price} · {product.size}</p>
          </div>
        </div>
        {outOfStock ? (
          <Button variant="outline" disabled className="shrink-0">Out of stock</Button>
        ) : (
          <Button
            className="shrink-0"
            onClick={() => {
              addItem(product, 1);
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1200);
            }}
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            {added ? "Added" : "Add to cart"}
          </Button>
        )}
      </div>
    </div>
  );
}
