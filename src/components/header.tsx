"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { nav } from "@/data/site";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { openCart, count } = useCart();
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 350);
    return () => window.clearTimeout(t);
  }, [count]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="on-dark sticky top-0 z-40 border-b border-panel bg-ink text-sand">
      <div className="page flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" prefetch={false}>
          <Image
            src="/images/brand/kov-logo-small.png"
            alt="KOV Formulation Laboratory"
            width={150}
            height={63}
            priority
            className="h-auto w-[132px] md:w-[150px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive(pathname, item.href)
                      ? "text-sand"
                      : "text-grey hover:text-sand"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-0.5 left-0 h-px bg-caramel transition-transform duration-200 ${
                      isActive(pathname, item.href)
                        ? "scale-x-100"
                        : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel"
          >
            <Heart className="size-5" />
          </Link>
          <Link
            href="/account/dashboard"
            aria-label="Account"
            className="flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel"
          >
            <User className="size-5" />
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${count} items)`}
            className={`relative flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel ${bump ? "cart-bump text-caramel" : ""}`}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-semibold text-ink">
                {count}
              </span>
            )}
          </button>
          <Button asChild>
            <Link href="/contact">Request a formulation</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel"
          >
            <Heart className="size-5" />
          </Link>
          <Link
            href="/account/dashboard"
            aria-label="Account"
            className="flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel"
          >
            <User className="size-5" />
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${count} items)`}
            className={`relative flex size-10 items-center justify-center text-sand transition-colors hover:text-caramel ${bump ? "cart-bump text-caramel" : ""}`}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-semibold text-ink">
                {count}
              </span>
            )}
          </button>
          <Button
            variant="outline-dark"
            size="icon"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-panel bg-ink lg:hidden"
        >
          <ul className="page">
            {nav.map((item, index) => (
              <li key={item.href} className="border-b border-panel last:border-b-0">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-baseline gap-4 py-4 text-base transition-colors ${
                    isActive(pathname, item.href)
                      ? "text-sand"
                      : "text-grey hover:text-sand"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-display text-[11px] tracking-widest ${
                      isActive(pathname, item.href) ? "text-caramel" : "text-panel"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="py-5">
              <Button className="w-full" asChild>
                <Link href="/contact">Request a formulation</Link>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
