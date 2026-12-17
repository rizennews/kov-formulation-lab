"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight, SlidersHorizontal, Star } from "lucide-react";
import { SHOP_URL, shopProducts, type ShopProduct } from "@/data/site";

const FILTERS = ["All", "Bestsellers", "Face", "Hair", "Body"] as const;
type Filter = (typeof FILTERS)[number];
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const PAGE_SIZE = 9;

function priceValue(product: ShopProduct) {
  return parseFloat(product.price.replace(/[^0-9.]/g, "")) || 0;
}

export default function ShopGrid() {
  const [active, setActive] = useState<Filter>("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [shownCount, setShownCount] = useState(PAGE_SIZE);

  const filtered = shopProducts
    .filter((product) =>
      active === "All"
        ? true
        : active === "Bestsellers"
          ? product.bestseller
          : product.category === active,
    )
    .sort((a, b) => {
      if (sort === "price-asc") return priceValue(a) - priceValue(b);
      if (sort === "price-desc") return priceValue(b) - priceValue(a);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const visible = filtered.slice(0, shownCount);

  return (
    <>
      {/* Header (AB pattern): big title left, category pills right via toolbar panel */}
      <section className="border-b border-mist bg-background">
        <div className="px-4 pt-10 pb-10 sm:px-6 md:pt-14 md:pb-12">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-olive" />
              </li>
              <li aria-current="page" className="font-semibold text-ink">
                Shop
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.95]">
            Shop
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">
            Face, hair and body care formulated and made in our Tema
            laboratory, ready-made to buy, or made under your own name.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="px-4 sm:px-6">
          {/* Toolbar: Filters toggle left, count + sort right (AB pattern) */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="shop-filters"
              onClick={() => setFiltersOpen((v) => !v)}
              className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-ink uppercase transition-colors hover:text-olive"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Filters
            </button>

            <div className="flex items-center gap-5 text-sm">
              <span aria-live="polite" className="text-muted-foreground">
                {filtered.length} Results
              </span>
              <label className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
                Sort by
                <select
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value as SortKey);
                    setShownCount(PAGE_SIZE);
                  }}
                  className="cursor-pointer bg-transparent text-sm font-normal tracking-normal normal-case underline decoration-mist underline-offset-4 outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </label>
            </div>
          </div>

          {/* Category pills, toggled by Filters, right-aligned on desktop */}
          <div
            id="shop-filters"
            className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
              filtersOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-wrap gap-2 py-2 lg:justify-end">
                {FILTERS.map((filter) => {
                  const isActive = active === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActive(filter);
                        setShownCount(PAGE_SIZE);
                      }}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? "border-ink bg-ink text-sand"
                          : "border-mist bg-transparent text-ink hover:border-ink/50"
                      }`}
                    >
                      {filter === "All" ? "All products" : filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Product grid */}
          {visible.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">
              Nothing here yet. Check back soon.
            </p>
          ) : (
            <div
              key={`${active}-${sort}`}
              className="grid grid-cols-2 gap-x-4 gap-y-12 pt-6 pb-10 lg:grid-cols-3 lg:gap-x-5"
            >
              {visible.map((product, index) => (
                <a
                  key={product.name}
                  href={SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal group block outline-none"
                  style={
                    { "--reveal-delay": `${Math.min(index, 8) * 70}ms` } as CSSProperties
                  }
                  aria-label={`${product.name}, ${product.descriptor} (opens our external store)`}
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-card">
                    <Image
                      src={product.image}
                      alt={`${product.name} ${product.descriptor}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="object-contain p-8 transition-transform duration-500 group-hover:scale-105 sm:p-10"
                    />
                    {product.badge && (
                      <span className="absolute top-4 left-4 rounded-sm bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-5 text-sm font-semibold tracking-[0.08em] text-ink uppercase group-hover:underline group-hover:underline-offset-4">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {product.descriptor}
                  </p>

                  <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-semibold tracking-[0.06em] uppercase">
                      {product.price}
                    </span>
                    {product.rating && (
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Star
                          className="size-3.5 fill-ink text-ink"
                          aria-hidden="true"
                        />
                        {product.rating}
                      </span>
                    )}
                    <span className="tracking-[0.1em] text-muted-foreground uppercase">
                      {product.size}
                    </span>
                  </p>

                  <span className="mt-4 inline-flex rounded-full bg-taupe/70 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors group-hover:bg-caramel">
                    Quick shop
                  </span>
                </a>
              ))}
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
    </>
  );
}
