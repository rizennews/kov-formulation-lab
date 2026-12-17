"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { ShopProduct } from "@/data/site";

export default function AddToCartButton({ product, className }: { product: ShopProduct; className?: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const outOfStock = product.inStock === false;

  if (outOfStock) {
    return (
      <Button className={className} variant="outline" disabled>
        Out of stock
      </Button>
    );
  }

  return (
    <Button
      className={className}
      onClick={() => {
        addItem(product, 1);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      <ShoppingBag className="size-4" aria-hidden="true" />
      {added ? "Added to cart" : "Add to cart"}
    </Button>
  );
}
