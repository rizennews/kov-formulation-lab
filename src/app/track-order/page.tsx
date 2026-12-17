"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/lib/store";
import { formatGhs } from "@/lib/shop";

const STEPS = ["Pending", "Confirmed", "Shipped", "Delivered"];

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const orders = store.getOrders();
    const found = orders.find((o) => o.id.toLowerCase() === orderId.trim().toLowerCase() && o.customer.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) { setResult(null); setError("No matching order found on this device. Check the order ID and email."); return; }
    setResult(found);
  }

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Support</p>
        <h1 className="mt-3 font-display text-4xl">Track your order</h1>
        <p className="mt-3 max-w-[60ch] text-sm text-muted-foreground">Enter your order ID and email to check your order status (demo frontend).</p>

        <form onSubmit={submit} className="mt-8 grid max-w-xl gap-4">
          <div className="space-y-2"><Label htmlFor="orderId">Order ID</Label><Input id="orderId" value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="KOV-123456" required /></div>
          <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit">Track order</Button>
        </form>

        {result && (
          <div className="mt-10 max-w-3xl border border-mist p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium">{result.id}</p>
                <p className="text-sm text-muted-foreground">{new Date(result.createdAt).toLocaleString()}</p>
              </div>
              <span className="rounded-full bg-taupe/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">{result.status}</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {STEPS.map((step, i) => {
                const idx = result.status === "Cancelled" ? -1 : STEPS.indexOf(result.status);
                const done = result.status !== "Cancelled" && i <= idx;
                return <div key={step} className={`border p-4 text-sm ${done ? "border-caramel bg-caramel/10" : "border-mist"}`}><p className="text-xs text-muted-foreground">Step {i+1}</p><p className="mt-1 font-medium">{step}</p></div>;
              })}
            </div>
            <div className="mt-6 border-t border-mist pt-4 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Total:</span> {formatGhs(result.total ?? result.subtotal)}</p>
              <p className="mt-2"><span className="font-medium text-foreground">Items:</span> {result.items.map((i: any) => `${i.name} x ${i.qty}`).join(", ")}</p>
            </div>
            <div className="mt-6">
              <Link href={`/account/orders/${result.id}`} className="text-link text-sm">View order details</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
