"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { slugify } from "@/lib/shop";
import { store } from "@/lib/store";
import type { ShopProduct } from "@/data/site";

export default function ProductPurchase({ product }: { product: ShopProduct }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [compared, setCompared] = useState(false);
  const variants = product.variants?.length ? product.variants : null;
  const [variantLabel, setVariantLabel] = useState(variants?.[0]?.label || "");
  const selectedVariant = variants?.find((v) => v.label === variantLabel) || variants?.[0];
  const maxQty = selectedVariant?.stock ?? product.stock ?? (product.inStock === false ? 0 : 10);
  const outOfStock = maxQty <= 0 || product.inStock === false;
  const wished = has(slugify(product.name));
  const price = selectedVariant?.price || product.price;

  return (
    <div className="space-y-4">
      {variants && (
        <div>
          <p className="text-sm font-medium">Size / option</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v.label}
                type="button"
                onClick={() => { setVariantLabel(v.label); setQty(1); }}
                className={`rounded-full border px-4 py-2 text-sm ${variantLabel === v.label ? "border-ink bg-ink text-sand" : "border-mist hover:border-ink"}`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center border border-mist">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-10 items-center justify-center hover:bg-taupe">
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(maxQty || 1, q + 1))} className="flex size-10 items-center justify-center hover:bg-taupe">
            <Plus className="size-4" />
          </button>
        </div>

        {outOfStock ? (
          <Button variant="outline" disabled>Out of stock</Button>
        ) : (
          <Button
            onClick={() => {
              addItem(product, qty, selectedVariant ? { label: selectedVariant.label, price: selectedVariant.price, size: selectedVariant.size, stock: selectedVariant.stock } : undefined);
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1200);
            }}
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            {added ? "Added to cart" : `Add to cart · ${price}`}
          </Button>
        )}

        <button
          type="button"
          onClick={() => toggle(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors ${wished ? "border-caramel bg-caramel/10 text-caramel" : "border-mist text-ink hover:border-ink"}`}
        >
          <Heart className={`size-4 ${wished ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        {!outOfStock && <span>{maxQty} in stock</span>}
        {maxQty > 0 && maxQty <= 5 && <span className="text-caramel">Low stock</span>}
        {wished && <span>Saved to your wishlist.</span>}
        <button type="button" className="underline underline-offset-4 hover:text-foreground" onClick={() => { store.toggleCompare(slugify(product.name)); setCompared((v) => !v); }}>
          {compared ? "Remove from compare" : "Compare product"}
        </button>
        {compared && <a href="/compare" className="underline underline-offset-4 hover:text-foreground">View compare</a>}
      </div>
    </div>
  );
}
