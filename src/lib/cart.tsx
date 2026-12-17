"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ShopProduct } from "@/data/site";
import { priceNumber, slugify } from "@/lib/shop";
import { store } from "@/lib/store";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  price: string;
  image: string;
  size: string;
  variant?: string;
  qty: number;
  maxQty: number;
};

type Toast = { id: number; message: string };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  toast: Toast | null;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: ShopProduct, qty?: number, variant?: { label: string; price: string; size: string; stock: number }) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    const saved = store.getCart<CartItem[]>([]);
    // migrate old items without key/maxQty
    setItems(saved.map((i: any) => ({ ...i, key: i.key || i.slug, maxQty: i.maxQty || 10 })));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    store.setCart(items);
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, i) => sum + priceNumber(i.price) * i.qty, 0);
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      toast,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (product, qty = 1, variant) => {
        const slug = slugify(product.name);
        const chosen = variant || (product.variants?.[0] ? { label: product.variants[0].label, price: product.variants[0].price, size: product.variants[0].size, stock: product.variants[0].stock } : undefined);
        const key = chosen ? `${slug}__${slugify(chosen.label)}` : slug;
        const price = chosen?.price || product.price;
        const size = chosen?.size || product.size;
        const maxQty = Math.max(0, chosen?.stock ?? product.stock ?? (product.inStock === false ? 0 : 10));
        if (maxQty <= 0) {
          setToast({ id: Date.now(), message: `${product.name} is out of stock` });
          return;
        }
        setItems((prev) => {
          const found = prev.find((i) => i.key === key);
          if (found) {
            return prev.map((i) => i.key === key ? { ...i, qty: Math.min(maxQty, i.qty + qty), maxQty, price, size } : i);
          }
          return [...prev, { key, slug, name: product.name, price, image: product.image, size, variant: chosen?.label, qty: Math.min(maxQty, qty), maxQty }];
        });
        setToast({ id: Date.now(), message: `${product.name}${chosen ? ` (${chosen.label})` : ""} added to cart` });
        setIsOpen(true);
      },
      removeItem: (key) => setItems((prev) => prev.filter((i) => i.key !== key)),
      setQty: (key, qty) =>
        setItems((prev) =>
          prev
            .map((i) => (i.key === key ? { ...i, qty: Math.min(i.maxQty || 99, Math.max(0, qty)) } : i))
            .filter((i) => i.qty > 0),
        ),
      clear: () => setItems([]),
    };
  }, [items, isOpen, toast]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
