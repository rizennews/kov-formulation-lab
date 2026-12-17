"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatGhs } from "@/lib/shop";
import { Button } from "@/components/ui/button";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQty, subtotal, count, toast } = useCart();

  return (
    <>
      <div aria-live="polite" className="pointer-events-none fixed top-5 right-5 z-[60]">
        {toast && (
          <div key={toast.id} className="rounded-full bg-ink px-4 py-3 text-sm text-sand shadow-lg" style={{ animation: "cartToast .25s ease-out" }}>
            {toast.message}
          </div>
        )}
      </div>

      <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeCart}
      />
      <aside
        aria-label="Shopping cart"
        className={`absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-mist px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-medium">Your cart</h2>
            <span className="text-sm text-muted-foreground">({count})</span>
          </div>
          <button type="button" onClick={closeCart} aria-label="Close cart" className="flex size-10 items-center justify-center rounded-full hover:bg-taupe">
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-taupe/60">
              <ShoppingBag className="size-7 text-olive" aria-hidden="true" />
            </div>
            <p className="mt-5 font-display text-2xl">Your cart is empty</p>
            <p className="mt-2 max-w-[28ch] text-sm text-muted-foreground">
              Discover our skincare essentials and start your routine.
            </p>
            <Button className="mt-6" asChild onClick={closeCart}>
              <Link href="/shop">Shop now</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-mist">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <div className="relative size-24 shrink-0 overflow-hidden bg-card">
                      <Image src={item.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link href={`/shop/${item.slug}`} onClick={closeCart} className="text-sm font-semibold hover:underline">
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.size}{item.variant ? ` · ${item.variant}` : ""}</p>
                        </div>
                        <button type="button" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`} className="text-muted-foreground hover:text-foreground">
                          <X className="size-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex items-center border border-mist">
                          <button type="button" aria-label="Decrease quantity" onClick={() => setQty(item.key, item.qty - 1)} className="flex size-8 items-center justify-center hover:bg-taupe">
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.qty}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => setQty(item.key, item.qty + 1)} className="flex size-8 items-center justify-center hover:bg-taupe">
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <p className="text-sm font-medium">{item.price}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-mist px-5 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatGhs(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
              <div className="mt-4 grid gap-3">
                <Button asChild className="w-full" onClick={closeCart}>
                  <Link href="/checkout">Checkout</Link>
                </Button>
                <Button asChild variant="outline" className="w-full" onClick={closeCart}>
                  <Link href="/shop">Continue shopping</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
    </>
  );
}
