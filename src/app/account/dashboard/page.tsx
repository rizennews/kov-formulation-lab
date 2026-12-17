"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { formatGhs, slugify } from "@/lib/shop";
import { shopProducts } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Package, RotateCcw, Truck, User, XCircle } from "lucide-react";
import { store } from "@/lib/store";

type OrderItem = { slug?: string; name: string; qty: number; price: string; image?: string };
type Order = {
  id: string;
  status: string;
  subtotal: number;
  total?: number;
  discount?: number;
  shippingCost?: number;
  shippingDiscount?: number;
  shippingMethod?: string;
  coupon?: string | null;
  createdAt: string;
  customer: { name: string; email: string; phone?: string; address?: string; city?: string; notes?: string };
  items: OrderItem[];
};

type Session = { name: string; email: string } | null;
type Profile = { name: string; email: string; phone: string; address: string; city: string };

const TABS = ["Overview", "Orders", "Tracking", "Profile", "Address", "Security", "Wishlist"] as const;
type Tab = (typeof TABS)[number];
const STEPS = ["Pending", "Confirmed", "Shipped", "Delivered"];

export default function DashboardPage() {
  const { addItem } = useCart();
  const { items: wishlistItems } = useWishlist();
  const [tab, setTab] = useState<Tab>("Overview");
  const [session, setSession] = useState<Session>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("All");
  const [trackingId, setTrackingId] = useState<string>("");
  const [profile, setProfile] = useState<Profile>({ name: "", email: "", phone: "", address: "", city: "" });
  const [saved, setSaved] = useState("");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordMsg, setPasswordMsg] = useState("");
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("Changed my mind");

  useEffect(() => {
    const sess = store.getSession();
    setSession(sess);
    const loaded = store.getOrders() as unknown as Order[];
    setOrders(loaded);
    if (loaded[0]) setTrackingId(loaded[0].id);
    const prof = store.getProfile();
    setProfile({
      name: prof?.name || sess?.name || "",
      email: prof?.email || sess?.email || "",
      phone: prof?.phone || "",
      address: prof?.address || "",
      city: prof?.city || "",
    });
  }, []);

  function persistOrders(next: Order[]) {
    setOrders(next);
    store.setOrders(next as any);
  }

  function logout() {
    store.clearSession();
    setSession(null);
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    store.setProfile(profile);
    store.setSession({ name: profile.name, email: profile.email });
    const user = store.getUser();
    if (user) store.setUser({ ...user, name: profile.name, email: profile.email });
    setSession({ name: profile.name, email: profile.email });
    setSaved("Profile saved.");
    window.setTimeout(() => setSaved(""), 2000);
  }

  function openCancelModal(id: string) {
    setCancelTarget(id);
    setCancelReason("Changed my mind");
  }

  function confirmCancelOrder() {
    if (!cancelTarget) return;
    const next = orders.map((o) => (o.id === cancelTarget && o.status === "Pending" ? { ...o, status: "Cancelled", cancelReason: cancelReason || "No reason provided" } : o));
    persistOrders(next);
    setCancelTarget(null);
  }

  function reorder(order: Order) {
    order.items.forEach((item) => {
      const product = shopProducts.find((p) => p.name === item.name || slugify(p.name) === item.slug);
      if (product && product.inStock !== false) addItem(product, item.qty || 1);
    });
  }

  function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (passwords.next.length < 6) { setPasswordMsg("New password must be at least 6 characters."); return; }
    if (passwords.next !== passwords.confirm) { setPasswordMsg("Passwords do not match."); return; }
    const user = store.getUser();
    if (user) store.setUser({ ...user, password: passwords.next });
    setPasswordMsg("Password updated (demo).");
    setPasswords({ current: "", next: "", confirm: "" });
  }

  const visibleOrders = orders.filter((o) => (filter === "All" ? true : o.status === filter));
  const tracked = orders.find((o) => o.id === trackingId) || orders[0] || null;
  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    delivered: orders.filter((o) => o.status === "Delivered").length,
    cancelled: orders.filter((o) => o.status === "Cancelled").length,
  }), [orders]);

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Account</p>
            <h1 className="mt-3 font-display text-4xl">Your dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {session ? `Signed in as ${session.name} (${session.email})` : "Sign in to manage your account (demo frontend)."}
            </p>
          </div>
          <div className="flex gap-3">
            {session ? (
              <Button variant="outline" onClick={logout}>Sign out</Button>
            ) : (
              <>
                <Button asChild variant="outline"><Link href="/account/login">Sign in</Link></Button>
                <Button asChild><Link href="/account/register">Create account</Link></Button>
              </>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="border border-mist p-3 self-start">
            <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Dashboard sections">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`whitespace-nowrap rounded-sm px-3 py-2 text-left text-sm transition-colors ${tab === t ? "bg-ink text-sand" : "text-foreground hover:bg-taupe/60"}`}
                >
                  {t}
                </button>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            {tab === "Overview" && (
              <div className="space-y-8">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total orders", value: stats.total, icon: Package },
                    { label: "Pending", value: stats.pending, icon: Truck },
                    { label: "Delivered", value: stats.delivered, icon: Package },
                    { label: "Wishlist", value: wishlistItems.length, icon: Heart },
                  ].map((s) => (
                    <div key={s.label} className="border border-mist p-5">
                      <s.icon className="size-5 text-olive" aria-hidden="true" />
                      <p className="mt-4 text-2xl font-semibold">{s.value}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="border border-mist p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display text-2xl">Recent orders</h2>
                    <button type="button" className="text-link text-sm" onClick={() => setTab("Orders")}>View all</button>
                  </div>
                  {orders.length === 0 ? (
                    <p className="mt-4 text-sm text-muted-foreground">No orders yet.</p>
                  ) : (
                    <ul className="mt-4 divide-y divide-mist">
                      {orders.slice(0, 3).map((order) => (
                        <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
                          <div>
                            <Link href={`/account/orders/${order.id}`} className="font-medium hover:underline">{order.id}</Link>
                            <p className="text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <span className="rounded-full bg-taupe/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">{order.status}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {tab === "Orders" && (
              <div className="border border-mist p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-2xl">Orders</h2>
                  <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 border border-mist bg-transparent px-3 text-sm">
                    <option value="All">All orders</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                {visibleOrders.length === 0 ? (
                  <div className="mt-6 text-sm text-muted-foreground">
                    <p>No orders found.</p>
                    <Button asChild className="mt-4"><Link href="/shop">Start shopping</Link></Button>
                  </div>
                ) : (
                  <ul className="mt-5 divide-y divide-mist">
                    {visibleOrders.map((order) => (
                      <li key={order.id} className="py-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <Link href={`/account/orders/${order.id}`} className="font-medium hover:underline">{order.id}</Link>
                            <p className="mt-1 text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p>
                            <p className="mt-2 text-sm text-muted-foreground">{order.items.map((i) => `${i.name} x ${i.qty}`).join(", ")}</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex rounded-full bg-taupe/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">{order.status}</span>
                            <p className="mt-2 text-sm font-semibold">{formatGhs(order.total ?? order.subtotal)}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <Button variant="outline" asChild><Link href={`/account/orders/${order.id}`}>View details</Link></Button>
                          <Button variant="outline" onClick={() => { setTrackingId(order.id); setTab("Tracking"); }}><Truck className="size-4" aria-hidden="true" />Track</Button>
                          <Button variant="outline" onClick={() => reorder(order)}><RotateCcw className="size-4" aria-hidden="true" />Reorder</Button>
                          <Button variant="outline" asChild><Link href={`/account/orders/${order.id}#follow-up`}>Follow up</Link></Button>
                          {order.status === "Pending" && (
                            <Button variant="outline" onClick={() => openCancelModal(order.id)}><XCircle className="size-4" aria-hidden="true" />Cancel order</Button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {tab === "Tracking" && (
              <div className="border border-mist p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-2xl">Order tracking</h2>
                  <select value={tracked?.id || ""} onChange={(e) => setTrackingId(e.target.value)} className="h-10 border border-mist bg-transparent px-3 text-sm">
                    {orders.length === 0 && <option value="">No orders</option>}
                    {orders.map((o) => <option key={o.id} value={o.id}>{o.id}</option>)}
                  </select>
                </div>

                {!tracked ? (
                  <p className="mt-6 text-sm text-muted-foreground">No order to track yet.</p>
                ) : (
                  <div className="mt-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-sm text-muted-foreground">Order <span className="font-medium text-foreground">{tracked.id}</span></p>
                      <span className="inline-flex rounded-full bg-taupe/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">{tracked.status}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">Placed on {new Date(tracked.createdAt).toLocaleString()}</p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-4">
                      {STEPS.map((step, i) => {
                        const currentIndex = tracked.status === "Cancelled" ? -1 : STEPS.indexOf(tracked.status);
                        const safeIndex = currentIndex === -1 && tracked.status !== "Cancelled" ? 0 : currentIndex;
                        const done = tracked.status !== "Cancelled" && i <= safeIndex;
                        const current = tracked.status !== "Cancelled" && i === safeIndex;
                        return (
                          <div key={step} className={`border p-4 text-sm ${done ? "border-caramel bg-caramel/10" : "border-mist bg-card/30"} ${current ? "ring-1 ring-caramel" : ""}`}>
                            <p className="text-xs text-muted-foreground">Step {i + 1}</p>
                            <p className="mt-1 font-medium">{step}</p>
                            <p className="mt-2 text-xs text-muted-foreground">{current ? "Current status" : done ? "Completed" : "Upcoming"}</p>
                          </div>
                        );
                      })}
                    </div>
                    {tracked.status === "Cancelled" && <p className="mt-4 text-sm text-destructive">This order was cancelled.</p>}

                    <div className="mt-6 grid gap-4 border-t border-mist pt-5 text-sm text-muted-foreground sm:grid-cols-2">
                      <p><span className="font-medium text-foreground">Delivery method:</span> {tracked.shippingMethod ? tracked.shippingMethod.replace("-", " / ") : "To be confirmed"}</p>
                      <p><span className="font-medium text-foreground">Total:</span> {formatGhs(tracked.total ?? tracked.subtotal)}</p>
                      <p><span className="font-medium text-foreground">Address:</span> {tracked.customer.address || "Not provided"}{tracked.customer.city ? `, ${tracked.customer.city}` : ""}</p>
                      <p><span className="font-medium text-foreground">Items:</span> {tracked.items.map((i) => `${i.name} x ${i.qty}`).join(", ")}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      <Button variant="outline" asChild><Link href={`/account/orders/${tracked.id}`}>View full order</Link></Button>
                      <Button variant="outline" asChild><Link href={`/account/orders/${tracked.id}`}>Order follow-up</Link></Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {tab === "Profile" && (
              <div className="border border-mist p-6">
                <h2 className="font-display text-2xl">Profile</h2>
                <form onSubmit={saveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2"><Label htmlFor="p-name">Full name</Label><Input id="p-name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
                  <div className="space-y-2"><Label htmlFor="p-email">Email</Label><Input id="p-email" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
                  <div className="space-y-2"><Label htmlFor="p-phone">Phone</Label><Input id="p-phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
                  {saved && <p className="text-sm text-caramel sm:col-span-2">{saved}</p>}
                  <div className="sm:col-span-2"><Button type="submit" variant="outline">Save profile</Button></div>
                </form>
              </div>
            )}

            {tab === "Address" && (
              <div className="border border-mist p-6">
                <h2 className="font-display text-2xl">Address book</h2>
                <form onSubmit={saveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2"><Label htmlFor="a-address">Delivery address</Label><Input id="a-address" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} /></div>
                  <div className="space-y-2"><Label htmlFor="a-city">City</Label><Input id="a-city" value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })} /></div>
                  <div className="space-y-2"><Label htmlFor="a-phone">Phone</Label><Input id="a-phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
                  {saved && <p className="text-sm text-caramel sm:col-span-2">{saved}</p>}
                  <div className="sm:col-span-2"><Button type="submit" variant="outline">Save address</Button></div>
                </form>
              </div>
            )}

            {tab === "Security" && (
              <div className="border border-mist p-6 max-w-xl">
                <h2 className="font-display text-2xl">Security</h2>
                <p className="mt-2 text-sm text-muted-foreground">Change your password (demo frontend).</p>
                <form onSubmit={changePassword} className="mt-5 space-y-4">
                  <div className="space-y-2"><Label htmlFor="pw-current">Current password</Label><Input id="pw-current" type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} /></div>
                  <div className="space-y-2"><Label htmlFor="pw-next">New password</Label><Input id="pw-next" type="password" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} required /></div>
                  <div className="space-y-2"><Label htmlFor="pw-confirm">Confirm new password</Label><Input id="pw-confirm" type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} required /></div>
                  {passwordMsg && <p className="text-sm text-muted-foreground">{passwordMsg}</p>}
                  <Button type="submit" variant="outline">Update password</Button>
                </form>
              </div>
            )}

            {tab === "Wishlist" && (
              <div className="border border-mist p-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl">Wishlist</h2>
                  <Link href="/wishlist" className="text-link text-sm">Open wishlist page</Link>
                </div>
                {wishlistItems.length === 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">No saved products yet.</p>
                ) : (
                  <ul className="mt-5 divide-y divide-mist">
                    {wishlistItems.map((p) => (
                      <li key={p.name} className="flex items-center justify-between gap-4 py-4 text-sm">
                        <Link href={`/shop/${slugify(p.name)}`} className="font-medium hover:underline">{p.name}</Link>
                        <span className="text-muted-foreground">{p.price}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {cancelTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Cancel order">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setCancelTarget(null)} />
          <div className="relative w-full max-w-md border border-mist bg-background p-6 shadow-xl">
            <h2 className="font-display text-2xl">Cancel order</h2>
            <p className="mt-2 text-sm text-muted-foreground">Please tell us why you’re cancelling this order.</p>
            <label className="mt-4 block text-sm font-medium" htmlFor="cancel-reason">Reason</label>
            <textarea id="cancel-reason" value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} rows={4} className="mt-2 w-full border border-mist bg-transparent px-3 py-2 text-sm outline-none" />
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setCancelTarget(null)}>Keep order</Button>
              <Button onClick={confirmCancelOrder}>Cancel order</Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
