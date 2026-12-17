"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { shopProducts, type ShopProduct } from "@/data/site";
import { slugify } from "@/lib/shop";
import { store } from "@/lib/store";

type WishlistContextValue = {
  slugs: string[];
  toggle: (product: ShopProduct) => void;
  has: (slug: string) => boolean;
  items: ShopProduct[];
};

const WishlistContext = createContext<WishlistContextValue | null>(null);


export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSlugs(store.getWishlist());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    store.setWishlist(slugs);
  }, [slugs, hydrated]);

  const value = useMemo<WishlistContextValue>(() => ({
    slugs,
    toggle: (product) => {
      const slug = slugify(product.name);
      setSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
    },
    has: (slug) => slugs.includes(slug),
    items: shopProducts.filter((p) => slugs.includes(slugify(p.name))),
  }), [slugs]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
