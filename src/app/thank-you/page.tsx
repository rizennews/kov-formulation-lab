"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatGhs } from "@/lib/shop";
import { store } from "@/lib/store";

type Order = {
  id: string;
  subtotal: number;
  customer: { name: string; email: string; address: string; city: string };
  items: { name: string; qty: number; price: string }[];
};

export default function ThankYouPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrder(store.getLastOrder() as any);
  }, []);

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <CheckCircle2 className="mx-auto size-12 text-caramel" aria-hidden="true" />
          <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Order confirmed</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]">Thank you for your order</h1>
          <p className="mt-4 text-muted-foreground">
            We have received your order{order ? ` (${order.id})` : ""}. Our team will contact you to confirm delivery and payment.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Status: <span className="font-medium text-foreground">Pending confirmation</span>. Delivery is typically 1-3 working days within Tema/Accra after confirmation.</p>
        </div>

        {order && (
          <div className="mx-auto mt-10 max-w-2xl border border-mist bg-card/30 p-6 text-left">
            <h2 className="font-display text-2xl">Order summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Order ID</dt><dd className="font-medium">{order.id}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Name</dt><dd>{order.customer.name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Email</dt><dd>{order.customer.email}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Delivery</dt><dd>{order.customer.address}, {order.customer.city}</dd></div>
            </dl>
            <ul className="mt-5 divide-y divide-mist border-t border-mist">
              {order.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-4 py-3 text-sm">
                  <span>{item.name} x {item.qty}</span>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-mist pt-4 font-semibold">
              <span>Total</span>
              <span>{formatGhs(order.subtotal)}</span>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/shop">Continue shopping</Link></Button>
          <Button asChild variant="outline"><Link href="/account/dashboard">View dashboard</Link></Button>
          <Button asChild variant="outline"><Link href="/track-order">Track order</Link></Button>
        </div>
      </div>
    </section>
  );
}
