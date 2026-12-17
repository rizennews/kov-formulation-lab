"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatGhs } from "@/lib/shop";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, subtotal, setQty, removeItem, clear } = useCart();

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Cart</p>
        <h1 className="mt-3 font-display text-4xl">Your cart</h1>

        {items.length === 0 ? (
          <div className="mt-10 border border-mist p-10 text-center">
            <p className="font-display text-2xl">Your cart is empty</p>
            <p className="mt-2 text-sm text-muted-foreground">Add products to begin your order.</p>
            <Button asChild className="mt-6"><Link href="/shop">Shop now</Link></Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div className="border border-mist">
              <ul className="divide-y divide-mist">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 p-4 sm:p-5">
                    <div className="relative size-24 shrink-0 bg-card">
                      <Image src={item.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link href={`/shop/${item.slug}`} className="font-medium hover:underline">{item.name}</Link>
                          <p className="mt-1 text-xs text-muted-foreground">{item.size}{item.variant ? ` · ${item.variant}` : ""}{item.maxQty ? ` · ${item.maxQty} in stock` : ""}</p>
                        </div>
                        <button type="button" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`} className="text-muted-foreground hover:text-foreground">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div className="flex items-center border border-mist">
                          <button type="button" aria-label="Decrease quantity" onClick={() => setQty(item.key, item.qty - 1)} className="flex size-9 items-center justify-center hover:bg-taupe"><Minus className="size-4" /></button>
                          <span className="w-10 text-center text-sm">{item.qty}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => setQty(item.key, item.qty + 1)} className="flex size-9 items-center justify-center hover:bg-taupe"><Plus className="size-4" /></button>
                        </div>
                        <p className="text-sm font-medium">{item.price}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-mist p-4">
                <button type="button" onClick={clear} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Clear cart</button>
              </div>
            </div>

            <div className="self-start border border-mist bg-card/30 p-6">
              <h2 className="font-display text-2xl">Order summary</h2>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatGhs(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>Calculated at checkout</span></div>
              </div>
              <div className="mt-5 flex justify-between border-t border-mist pt-4 font-semibold">
                <span>Total</span><span>{formatGhs(subtotal)}</span>
              </div>
              <Button asChild className="mt-6 w-full"><Link href="/checkout">Proceed to checkout</Link></Button>
              <Button asChild variant="outline" className="mt-3 w-full"><Link href="/shop">Continue shopping</Link></Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
