"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, ShoppingBag, Store, User } from "lucide-react";
import { useCart } from "@/lib/cart";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: Store },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
  { href: "/account/dashboard", label: "Account", icon: User },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { count, openCart } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-mist bg-background/95 backdrop-blur md:hidden" aria-label="Mobile quick navigation">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("?")[0]);
          if (item.href === "/cart") {
            return (
              <button
                key={item.href}
                type="button"
                onClick={openCart}
                className={`relative flex flex-col items-center gap-1 py-3 text-[11px] ${active ? "text-ink" : "text-muted-foreground"}`}
                aria-label="Open cart"
              >
                <Icon className="size-5" aria-hidden="true" />
                {count > 0 && <span className="absolute top-2 right-1/4 flex min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[9px] font-semibold text-ink">{count}</span>}
                <span>{item.label}</span>
              </button>
            );
          }
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-3 text-[11px] ${active ? "text-ink" : "text-muted-foreground"}`}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
