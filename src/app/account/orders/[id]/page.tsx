"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { formatGhs } from "@/lib/shop";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import { store } from "@/lib/store";

type Order = {
  id: string;
  status: string;
  subtotal: number;
  discount?: number;
  shippingMethod?: string;
  shippingCost?: number;
  shippingDiscount?: number;
  total?: number;
  coupon?: string | null;
  createdAt: string;
  customer: { name: string; email: string; phone?: string; address?: string; city?: string; notes?: string };
  items: { name: string; qty: number; price: string; image?: string }[];
};

const STEPS = ["Pending", "Confirmed", "Shipped", "Delivered"];

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [followUp, setFollowUp] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setOrder(store.getOrderById(params.id) as any);
  }, [params.id]);

  function submitFollowUp(e: React.FormEvent) {
    e.preventDefault();
    if (!order) return;
    const subject = encodeURIComponent(`Order follow-up: ${order.id}`);
    const body = encodeURIComponent(
      `Hello KOV Formulation Laboratory,\n\nI would like a follow-up on my order.\n\nOrder ID: ${order.id}\nName: ${order.customer.name}\nEmail: ${order.customer.email}\n\nMessage:\n${followUp}\n`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (!order) {
    return (
      <section className="bg-background">
        <div className="page py-16 md:py-24">
          <h1 className="font-display text-4xl">Order not found</h1>
          <p className="mt-3 text-sm text-muted-foreground">This order may not exist on this device.</p>
          <Button asChild className="mt-6"><Link href="/account/dashboard">Back to dashboard</Link></Button>
        </div>
      </section>
    );
  }

  const statusIndex = order.status === "Cancelled" ? -1 : Math.max(0, STEPS.indexOf(order.status));

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <Link href="/account/dashboard" className="text-sm text-link">← Back to dashboard</Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Order details</p>
            <h1 className="mt-3 font-display text-4xl">{order.id}</h1>
            <p className="mt-2 text-sm text-muted-foreground">Placed on {new Date(order.createdAt).toLocaleString()}</p>
          </div>
          <span className="inline-flex rounded-full bg-taupe/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">{order.status}</span>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-4">
          {STEPS.map((step, i) => {
            const done = order.status === "Cancelled" ? false : i <= statusIndex;
            return (
              <div key={step} className={`border p-4 text-sm ${done ? "border-caramel bg-caramel/10" : "border-mist bg-card/30"}`}>
                <p className="text-xs text-muted-foreground">Step {i + 1}</p>
                <p className="mt-1 font-medium">{step}</p>
              </div>
            );
          })}
        </div>
        {order.status === "Cancelled" && <p className="mt-4 text-sm text-destructive">This order was cancelled.</p>}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="border border-mist p-6">
            <h2 className="font-display text-2xl">Items</h2>
            <ul className="mt-5 divide-y divide-mist">
              {order.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-4 py-4 text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-muted-foreground">Qty {item.qty}</p>
                  </div>
                  <p>{item.price}</p>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-mist pt-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatGhs(order.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{order.shippingCost ? formatGhs(order.shippingCost) : "Calculated / Free"}</span></div>
              {order.discount ? <div className="flex justify-between text-caramel"><span>Discount</span><span>-{formatGhs(order.discount)}</span></div> : null}
              {order.shippingDiscount ? <div className="flex justify-between text-caramel"><span>Shipping discount</span><span>-{formatGhs(order.shippingDiscount)}</span></div> : null}
              <div className="flex justify-between border-t border-mist pt-3 font-semibold"><span>Total</span><span>{formatGhs(order.total ?? order.subtotal)}</span></div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="border border-mist p-6">
              <h2 className="font-display text-2xl">Customer</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-muted-foreground">Name</dt><dd className="mt-1 font-medium">{order.customer.name}</dd></div>
                <div><dt className="text-muted-foreground">Email</dt><dd className="mt-1">{order.customer.email}</dd></div>
                {order.customer.phone && <div><dt className="text-muted-foreground">Phone</dt><dd className="mt-1">{order.customer.phone}</dd></div>}
                {order.customer.address && <div><dt className="text-muted-foreground">Address</dt><dd className="mt-1">{order.customer.address}{order.customer.city ? `, ${order.customer.city}` : ""}</dd></div>}
                {order.shippingMethod && <div><dt className="text-muted-foreground">Shipping method</dt><dd className="mt-1 capitalize">{order.shippingMethod.replace("-", " / ")}</dd></div>}
                {order.coupon && <div><dt className="text-muted-foreground">Coupon</dt><dd className="mt-1">{order.coupon}</dd></div>}
                {order.customer.notes && <div><dt className="text-muted-foreground">Note</dt><dd className="mt-1">{order.customer.notes}</dd></div>}
              </dl>
            </div>

            <div className="border border-mist p-6" id="follow-up">
              <h2 className="font-display text-2xl">Order follow-up</h2>
              <p className="mt-2 text-sm text-muted-foreground">Need an update on this order? Send a follow-up message to our team.</p>
              <form onSubmit={submitFollowUp} className="mt-4 space-y-3">
                <textarea
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  required
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full border border-mist bg-transparent px-3 py-2 text-sm outline-none"
                />
                <Button type="submit" variant="outline">Send follow-up</Button>
                {sent && <p className="text-sm text-muted-foreground">Your email app will open with the order details.</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
