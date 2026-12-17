"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatGhs } from "@/lib/shop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PaymentLogos from "@/components/payment-logos";
import { store } from "@/lib/store";

type Mode = "guest" | "login";

const REGIONS = [
  "Greater Accra", "Ashanti", "Western", "Eastern", "Central", "Volta", "Northern", "Upper East", "Upper West", "Bono", "Bono East", "Ahafo", "Savannah", "North East", "Oti", "Western North",
];

function shippingForRegion(region: string) {
  if (region === "Greater Accra") return { method: "greater-accra", cost: 30, label: "Delivery" };
  return { method: "regional", cost: 60, label: "Delivery" };
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("guest");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address1: "", address2: "", city: "Accra", region: "Greater Accra", notes: "", password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shippingMethod, setShippingMethod] = useState("accra-tema");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{code:string; type:"percent"|"ship"; value:number} | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("pay-on-delivery");
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [regionOpen, setRegionOpen] = useState(false);

  useEffect(() => {
    const source = store.getProfile() || store.getSession();
    const addresses = (store.getProfile() as any)?.addresses || [];
    setSavedAddresses(Array.isArray(addresses) ? addresses : []);
    if (source) {
      setForm((p) => ({
        ...p,
        name: source.name || p.name,
        email: source.email || p.email,
        phone: (source as any).phone || p.phone,
        address1: (source as any).address || p.address1,
        city: (source as any).city || p.city,
        region: (source as any).region || p.region,
      }));
    }
  }, []);

  function update(key: string, value: string) {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: "" }));
    if (key === "region") {
      const r = shippingForRegion(value);
      setShippingMethod(r.method);
    }
  }

  function validate() {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (form.phone.trim().length < 8) e.phone = "Enter a valid phone number.";
    if (form.address1.trim().length < 5) e.address1 = "Enter a delivery address.";
    if (!form.city.trim()) e.city = "City is required.";
    if (!form.region.trim()) e.region = "Region is required.";
    if (items.length === 0) e.cart = "Your cart is empty.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const ship = shippingForRegion(form.region);
  const shippingCost = shippingMethod === "pickup" ? 0 : ship.cost;
  const discount = appliedCoupon?.type === "percent" ? Math.round(subtotal * (appliedCoupon.value / 100)) : 0;
  const shippingDiscount = appliedCoupon?.type === "ship" ? shippingCost : 0;
  const total = Math.max(0, subtotal - discount + shippingCost - shippingDiscount);

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (code === "KOV10") { setAppliedCoupon({code, type:"percent", value:10}); setCouponMsg("10% discount applied."); }
    else if (code === "FREESHIP") { setAppliedCoupon({code, type:"ship", value:0}); setCouponMsg("Free shipping applied."); }
    else { setAppliedCoupon(null); setCouponMsg("Invalid coupon code (try KOV10 or FREESHIP)."); }
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const order = {
      id: `KOV-${Date.now().toString().slice(-6)}`,
      items,
      subtotal,
      discount,
      shippingMethod,
      shippingCost,
      shippingDiscount,
      total,
      coupon: appliedCoupon?.code || null,
      paymentMethod,
      customer: { name: form.name, email: form.email, phone: form.phone, address: `${form.address1}${form.address2 ? ", " + form.address2 : ""}`, city: form.city, region: form.region, notes: form.notes },
      mode,
      createdAt: new Date().toISOString(),
      status: "Pending",
    };
    store.addOrder(order as any);
    const existing = (store.getProfile() as any) || {};
    const addressEntry = { label: "Default", address: form.address1, address2: form.address2, city: form.city, region: form.region, phone: form.phone };
    const addresses = Array.isArray(existing.addresses) ? existing.addresses : [];
    const nextAddresses = [addressEntry, ...addresses.filter((a: any) => a.address !== addressEntry.address)].slice(0, 3);
    store.setProfile({ name: form.name, email: form.email, phone: form.phone, address: form.address1, city: form.city, region: form.region, addresses: nextAddresses } as any);
    if (mode === "login") {
      store.setUser({ name: form.name, email: form.email });
      store.setSession({ name: form.name, email: form.email });
    }
    clear();
    router.push("/thank-you");
  }

  if (items.length === 0) {
    return (
      <section className="bg-background">
        <div className="page py-20 text-center">
          <h1 className="font-display text-4xl">Checkout</h1>
          <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
          <Button asChild className="mt-6"><Link href="/shop">Go to shop</Link></Button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background">
      <div className="page py-10 md:py-16">
        <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]">Checkout</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-16">
          <form onSubmit={placeOrder} className="space-y-8" noValidate>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">Checkout as</p>
              <div className="mt-3 flex gap-3">
                <button type="button" onClick={() => setMode("guest")} className={`rounded-full border px-4 py-2 text-sm ${mode === "guest" ? "border-ink bg-ink text-sand" : "border-mist"}`}>Guest checkout</button>
                <button type="button" onClick={() => setMode("login")} className={`rounded-full border px-4 py-2 text-sm ${mode === "login" ? "border-ink bg-ink text-sand" : "border-mist"}`}>Existing customer</button>
              </div>
            </div>

            {savedAddresses.length > 0 && (
              <div className="border border-mist p-4">
                <p className="text-sm font-medium">Saved address</p>
                <button type="button" className="mt-2 text-sm text-link" onClick={() => { const a = savedAddresses[0]; setForm((p) => ({ ...p, address1: a.address || p.address1, address2: a.address2 || "", city: a.city || p.city, region: a.region || p.region, phone: a.phone || p.phone })); }}>
                  Use saved address: {savedAddresses[0].address}, {savedAddresses[0].city}
                </button>
              </div>
            )}

            {mode === "login" && (
              <div className="grid gap-4 rounded-md border border-mist bg-card/50 p-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2"><p className="text-sm text-muted-foreground">Sign in to checkout faster (demo frontend login).</p></div>
                <div className="space-y-2"><Label htmlFor="login-email">Email</Label><Input id="login-email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required /></div>
                <div className="space-y-2"><Label htmlFor="login-password">Password</Label><Input id="login-password" type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required /></div>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="name">Full name</Label><Input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} required />{errors.name && <p className="text-xs text-destructive">{errors.name}</p>}</div>
              <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />{errors.email && <p className="text-xs text-destructive">{errors.email}</p>}</div>
              <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} required />{errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}</div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="address1">Address line 1</Label><Input id="address1" value={form.address1} onChange={(e) => update("address1", e.target.value)} required />{errors.address1 && <p className="text-xs text-destructive">{errors.address1}</p>}</div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="address2">Address line 2 (optional)</Label><Input id="address2" value={form.address2} onChange={(e) => update("address2", e.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="city">City</Label><Input id="city" value={form.city} onChange={(e) => update("city", e.target.value)} required />{errors.city && <p className="text-xs text-destructive">{errors.city}</p>}</div>
              <div className="space-y-2">
                <Label>Region</Label>
                <div className="relative border border-mist bg-background">
                  <button type="button" onClick={() => setRegionOpen((v) => !v)} className="flex h-10 w-full items-center justify-between px-3 text-sm" aria-haspopup="listbox" aria-expanded={regionOpen}>
                    <span>{form.region}</span>
                    <span className="text-muted-foreground">▾</span>
                  </button>
                  {regionOpen && (
                    <div className="absolute z-20 mt-1 w-full border border-mist bg-background shadow-lg">
                      <div className="flex items-center justify-between border-b border-mist px-2 py-2">
                        <button type="button" aria-label="Previous region" className="flex size-8 items-center justify-center border border-mist text-xs hover:bg-taupe" onClick={() => { const i = REGIONS.indexOf(form.region); update("region", REGIONS[(i - 1 + REGIONS.length) % REGIONS.length]); }}>▲</button>
                        <span className="text-xs text-muted-foreground">Scroll or use arrows</span>
                        <button type="button" aria-label="Next region" className="flex size-8 items-center justify-center border border-mist text-xs hover:bg-taupe" onClick={() => { const i = REGIONS.indexOf(form.region); update("region", REGIONS[(i + 1) % REGIONS.length]); }}>▼</button>
                      </div>
                      <div role="listbox" aria-label="Region" className="max-h-44 overflow-y-auto">
                        {REGIONS.map((r) => (
                          <button key={r} type="button" role="option" aria-selected={form.region === r} onClick={() => { update("region", r); setRegionOpen(false); }} className={`block w-full px-3 py-2 text-left text-sm hover:bg-taupe ${form.region === r ? "bg-taupe/70 font-medium" : ""}`}>
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="notes">Order note (optional)</Label><Input id="notes" value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Delivery instructions, preferred time, etc." /></div>
            </div>

            <div className="border-t border-mist pt-6 space-y-6">
              <div>
                <p className="text-sm font-medium">Shipping method</p>
                <div className="mt-3 space-y-2 text-sm">
                  <label className="flex items-center justify-between gap-4 border border-mist p-3">
                    <span className="flex items-center gap-2"><input type="radio" name="shipping" checked={shippingMethod!=="pickup"} onChange={()=>setShippingMethod(ship.method)} /> Delivery</span>
                    <span>{formatGhs(ship.cost)}</span>
                  </label>
                  <label className="flex items-center justify-between gap-4 border border-mist p-3">
                    <span className="flex items-center gap-2"><input type="radio" name="shipping" checked={shippingMethod==="pickup"} onChange={()=>setShippingMethod("pickup")} /> Pickup</span>
                    <span>Free</span>
                  </label>
                </div>
              </div>

              <div>
                <Label htmlFor="coupon">Coupon code</Label>
                <div className="mt-2 flex gap-2">
                  <Input id="coupon" value={coupon} onChange={(e)=>setCoupon(e.target.value)} placeholder="KOV10 or FREESHIP" />
                  <Button type="button" variant="outline" onClick={applyCoupon}>Apply</Button>
                </div>
                {couponMsg && <p className="mt-2 text-sm text-muted-foreground">{couponMsg}</p>}
              </div>

              <div>
                <p className="text-sm font-medium">Payment method</p>
                <div className="mt-3 space-y-2 text-sm">
                  <label className="flex items-center gap-2 border border-mist p-3">
                    <input type="radio" name="payment" checked={paymentMethod==="pay-on-delivery"} onChange={()=>setPaymentMethod("pay-on-delivery")} />
                    Pay on delivery
                  </label>
                  <label className="flex items-center gap-2 border border-mist p-3">
                    <input type="radio" name="payment" checked={paymentMethod==="mobile-money"} onChange={()=>setPaymentMethod("mobile-money")} />
                    Mobile Money (MTN / AirtelTigo / Telecel)
                  </label>
                  <label className="flex items-center gap-2 border border-mist p-3">
                    <input type="radio" name="payment" checked={paymentMethod==="card"} onChange={()=>setPaymentMethod("card")} />
                    Card / Wallet (Visa, Mastercard, Amex, Apple Pay, Google Pay)
                  </label>
                </div>
                <PaymentLogos className="mt-3" />
                <p className="mt-3 text-sm text-muted-foreground">Payment is collected/confirmed by the team after checkout (demo frontend, no live gateway yet).</p>
                <p className="mt-2 text-sm text-muted-foreground">Delivery: confirmed by our team after checkout (Greater Accra typically 1-3 working days). Returns accepted for damaged/incorrect items within 48 hours.</p>
                <Button type="submit" size="lg" className="mt-5" disabled={loading}>
                  {loading ? "Placing order..." : "Place order"}
                </Button>
              </div>
            </div>
          </form>

          <div className="self-start border border-mist bg-card/30 p-6">
            <h2 className="font-display text-2xl">Order summary</h2>
            <ul className="mt-5 divide-y divide-mist">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <div className="relative size-16 shrink-0 bg-card">
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-contain p-1" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {item.qty}{item.variant ? ` · ${item.variant}` : ""}</p>
                  </div>
                  <p className="text-sm">{item.price}</p>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-mist pt-4 text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{formatGhs(subtotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shippingCost === 0 ? "Free" : formatGhs(shippingCost)}</span>
            </div>
            {discount > 0 && <div className="mt-2 flex items-center justify-between text-sm text-caramel"><span>Discount ({appliedCoupon?.code})</span><span>-{formatGhs(discount)}</span></div>}
            {shippingDiscount > 0 && <div className="mt-2 flex items-center justify-between text-sm text-caramel"><span>Shipping discount ({appliedCoupon?.code})</span><span>-{formatGhs(shippingDiscount)}</span></div>}
            <div className="mt-4 flex items-center justify-between border-t border-mist pt-4 font-semibold">
              <span>Total</span>
              <span>{formatGhs(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
