"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Heart, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { shopProducts, type ShopProduct } from "@/data/site";
import { useCart } from "@/lib/cart";
import { slugify } from "@/lib/shop";
import { useWishlist } from "@/lib/wishlist";
import { Button } from "@/components/ui/button";

const FILTERS = ["All", "Bestsellers", "Face", "Hair", "Body"] as const;
type Filter = (typeof FILTERS)[number];
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const PAGE_SIZE = 9;

function priceValue(product: ShopProduct) {
  return parseFloat(product.price.replace(/[^0-9.]/g, "")) || 0;
}

function NotifyMe({ productName }: { productName: string }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="mt-5 border-t border-mist pt-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
        try {
          const raw = localStorage.getItem("kov-notify");
          const list = raw ? JSON.parse(raw) : [];
          list.push({ productName, email, at: new Date().toISOString() });
          localStorage.setItem("kov-notify", JSON.stringify(list));
        } catch {}
        setDone(true);
      }}
    >
      <p className="text-sm font-medium">Get notified when it’s back</p>
      <p className="mt-1 text-xs text-muted-foreground">We’ll email you when {productName} is available.</p>
      {done ? (
        <p className="mt-3 text-sm text-caramel">You’re on the list.</p>
      ) : (
        <div className="mt-3 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="h-10 min-w-0 flex-1 border border-mist bg-transparent px-3 text-sm outline-none"
          />
          <Button type="submit" variant="outline">Notify me</Button>
        </div>
      )}
    </form>
  );
}

export default function ShopGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialFilter = (searchParams.get("category") as Filter) || "All";
  const initialSort = (searchParams.get("sort") as SortKey) || "featured";
  const initialQ = searchParams.get("q") || "";
  const [active, setActive] = useState<Filter>(FILTERS.includes(initialFilter) ? initialFilter : "All");
  const [sort, setSort] = useState<SortKey>(["featured", "price-asc", "price-desc", "name"].includes(initialSort) ? initialSort : "featured");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  const [quick, setQuick] = useState<ShopProduct | null>(null);
  const [query, setQuery] = useState(initialQ);
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  useEffect(() => {
    const params = new URLSearchParams();
    if (active !== "All") params.set("category", active);
    if (sort !== "featured") params.set("sort", sort);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [active, sort, query, pathname, router]);

  const filtered = shopProducts
    .filter((product) => {
      const matchFilter = active === "All" ? true : active === "Bestsellers" ? product.bestseller : product.category === active;
      const q = query.trim().toLowerCase();
      const matchQuery = !q || product.name.toLowerCase().includes(q) || product.descriptor.toLowerCase().includes(q) || product.category.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return priceValue(a) - priceValue(b);
      if (sort === "price-desc") return priceValue(b) - priceValue(a);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const visible = filtered.slice(0, shownCount);

  return (
    <>
      <section className="border-b border-mist bg-background">
        <div className="px-4 pt-10 pb-10 sm:px-6 md:pt-14 md:pb-12">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs">
              <li><Link href="/" className="text-muted-foreground transition-colors hover:text-ink">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5 text-olive" /></li>
              <li aria-current="page" className="font-semibold text-ink">Shop</li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.95]">Shop</h1>
          <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">
            Face, hair and body care formulated and made in our Tema laboratory.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="px-4 sm:px-6">
          <div className="border-b border-mist py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full lg:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setShownCount(PAGE_SIZE); }}
                  placeholder="Search products..."
                  className="h-11 w-full border border-mist bg-transparent pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <button
                  type="button"
                  aria-expanded={filtersOpen}
                  aria-controls="shop-filters"
                  onClick={() => setFiltersOpen((v) => !v)}
                  className="flex h-11 items-center gap-2 border border-mist px-4 text-xs font-semibold tracking-[0.14em] uppercase hover:border-ink"
                >
                  <SlidersHorizontal className="size-4" aria-hidden="true" />
                  Filters
                </button>
                <label className="flex h-11 items-center gap-2 border border-mist px-3 text-xs font-semibold tracking-[0.12em] uppercase">
                  <span className="text-muted-foreground">Sort</span>
                  <select
                    value={sort}
                    onChange={(event) => { setSort(event.target.value as SortKey); setShownCount(PAGE_SIZE); }}
                    className="bg-transparent text-sm font-normal tracking-normal normal-case outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </label>
                <span aria-live="polite" className="text-muted-foreground">{filtered.length} products</span>
                {(active !== "All" || query.trim() || sort !== "featured") && (
                  <button type="button" onClick={() => { setActive("All"); setQuery(""); setSort("featured"); setShownCount(PAGE_SIZE); }} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
                    Clear all
                  </button>
                )}
              </div>
            </div>
          </div>

          <div id="shop-filters" className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${filtersOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-wrap gap-2 py-2 lg:justify-end">
                {FILTERS.map((filter) => {
                  const isActive = active === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => { setActive(filter); setShownCount(PAGE_SIZE); }}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${isActive ? "border-ink bg-ink text-sand" : "border-mist bg-transparent text-ink hover:border-ink/50"}`}
                    >
                      {filter === "All" ? "All products" : filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">No products found. Try a different search or filter.</p>
              <button type="button" onClick={() => { setActive("All"); setQuery(""); setSort("featured"); setShownCount(PAGE_SIZE); }} className="mt-4 text-sm underline underline-offset-4">Clear filters</button>
            </div>
          ) : (
            <div key={`${active}-${sort}`} className="grid grid-cols-2 gap-x-4 gap-y-12 pt-6 pb-10 lg:grid-cols-3 lg:gap-x-5">
              {visible.map((product, index) => {
                const slug = slugify(product.name);
                return (
                  <article key={product.name} className="reveal group" style={{ "--reveal-delay": `${Math.min(index, 8) * 70}ms` } as CSSProperties}>
                    <div className="relative">
                      <Link href={`/shop/${slug}`} className="block outline-none" aria-label={`View ${product.name}`}>
                        <div className="relative aspect-[5/4] overflow-hidden bg-card">
                          <Image src={product.image} alt={`${product.name} ${product.descriptor}`} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-contain p-8 transition-transform duration-500 group-hover:scale-105 sm:p-10" />
                          {(product.badge || product.inStock === false) && (
                            <span className="absolute top-4 left-4 rounded-sm bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
                              {product.inStock === false ? "Out of stock" : product.badge}
                            </span>
                          )}
                        </div>
                      </Link>
                      <button
                        type="button"
                        aria-label={has(slug) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                        aria-pressed={has(slug)}
                        onClick={() => toggle(product)}
                        className={`absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm transition-colors ${has(slug) ? "text-caramel" : "text-ink hover:text-caramel"}`}
                      >
                        <Heart className={`size-4 ${has(slug) ? "fill-current" : ""}`} />
                      </button>
                    </div>
                    <Link href={`/shop/${slug}`} className="mt-5 block text-sm font-semibold tracking-[0.08em] text-ink uppercase hover:underline hover:underline-offset-4">
                      {product.name}
                    </Link>
                    <p className="mt-1.5 text-sm text-muted-foreground">{product.descriptor}</p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-semibold tracking-[0.06em] uppercase">{product.price}</span>
                      {product.rating && (
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Star className="size-3.5 fill-ink text-ink" aria-hidden="true" />
                          {product.rating}
                        </span>
                      )}
                      <span className="tracking-[0.1em] text-muted-foreground uppercase">{product.size}</span>
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setQuick(product)}
                        className="inline-flex cursor-pointer rounded-full bg-taupe/70 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-caramel"
                      >
                        Quick view
                      </button>
                      {product.inStock === false ? (
                        <button
                          type="button"
                          onClick={() => setQuick(product)}
                          className="inline-flex cursor-pointer rounded-full border border-mist px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-ink"
                        >
                          Notify me
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addItem(product, 1)}
                          className="inline-flex cursor-pointer rounded-full border border-ink px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-ink hover:text-sand"
                        >
                          Add to cart
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {filtered.length > visible.length && (
            <div className="flex justify-center pb-16">
              <button
                type="button"
                onClick={() => setShownCount((count) => count + PAGE_SIZE)}
                className="cursor-pointer rounded-full border border-ink px-8 py-3 text-[11px] font-semibold tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ink hover:text-sand"
              >
                Load more ({filtered.length - visible.length} more)
              </button>
            </div>
          )}
        </div>
      </section>

      {quick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={quick.name}>
          <div className="absolute inset-0 bg-ink/55" onClick={() => setQuick(null)} />
          <div className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-background md:grid-cols-2">
            <button type="button" onClick={() => setQuick(null)} aria-label="Close quick view" className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-background/90 hover:bg-taupe">
              <X className="size-5" />
            </button>
            <div className="relative aspect-square bg-card">
              <Image src={quick.image} alt={`${quick.name} ${quick.descriptor}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain p-8" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">{quick.category}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight">{quick.name}</h2>
              <p className="mt-3 text-muted-foreground">{quick.descriptor}</p>
              <p className="mt-4 text-lg font-semibold">{quick.price} <span className="ml-2 text-sm font-normal text-muted-foreground">{quick.size}</span></p>
              <div className="mt-6 flex flex-wrap gap-3">
                {quick.inStock === false ? (
                  <p className="w-full text-sm font-medium text-foreground">Out of stock</p>
                ) : (
                  <>
                    <Button onClick={() => { addItem(quick, 1); setQuick(null); }}>Add to cart</Button>
                    <Button variant="outline" onClick={() => { addItem(quick, 1); setQuick(null); router.push('/checkout'); }}>Buy now</Button>
                  </>
                )}
                <Button variant="outline" asChild onClick={() => setQuick(null)}>
                  <Link href={`/shop/${slugify(quick.name)}`}>View details</Link>
                </Button>
              </div>
              {quick.inStock === false && <NotifyMe productName={quick.name} />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
