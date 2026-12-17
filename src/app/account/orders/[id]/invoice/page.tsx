"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { store } from "@/lib/store";
import { formatGhs } from "@/lib/shop";
import { Button } from "@/components/ui/button";

export default function InvoicePage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<any>(null);
  useEffect(() => { setOrder(store.getOrderById(params.id)); }, [params.id]);

  if (!order) return <section className="bg-background"><div className="page py-16"><h1 className="font-display text-4xl">Invoice not found</h1><Button asChild className="mt-6"><Link href="/account/dashboard">Back to dashboard</Link></Button></div></section>;

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24 max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Invoice</p>
            <h1 className="mt-3 font-display text-4xl">Order {order.id}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p>
          </div>
          <Button variant="outline" onClick={() => window.print()}>Print / Save PDF</Button>
        </div>
        <div className="mt-10 border border-mist p-6">
          <div className="grid gap-6 sm:grid-cols-2 text-sm">
            <div><p className="text-muted-foreground">Billed to</p><p className="mt-1 font-medium">{order.customer.name}</p><p>{order.customer.email}</p><p>{order.customer.phone}</p><p>{order.customer.address}{order.customer.city ? `, ${order.customer.city}` : ""}</p></div>
            <div><p className="text-muted-foreground">Payment</p><p className="mt-1 font-medium capitalize">{(order.paymentMethod || "pay-on-delivery").replace(/-/g," ")}</p><p className="mt-3 text-muted-foreground">Status</p><p className="mt-1 font-medium">{order.status}</p></div>
          </div>
          <table className="mt-8 w-full text-sm">
            <thead><tr className="border-b border-mist text-left"><th className="py-3">Item</th><th className="py-3">Qty</th><th className="py-3 text-right">Price</th></tr></thead>
            <tbody>{order.items.map((i:any)=>(<tr key={i.name} className="border-b border-mist"><td className="py-3">{i.name}</td><td className="py-3">{i.qty}</td><td className="py-3 text-right">{i.price}</td></tr>))}</tbody>
          </table>
          <div className="mt-6 ml-auto max-w-xs space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatGhs(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{order.shippingCost ? formatGhs(order.shippingCost) : "Free"}</span></div>
            {order.discount ? <div className="flex justify-between"><span className="text-muted-foreground">Discount</span><span>-{formatGhs(order.discount)}</span></div> : null}
            <div className="flex justify-between border-t border-mist pt-3 font-semibold"><span>Total</span><span>{formatGhs(order.total ?? order.subtotal)}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
