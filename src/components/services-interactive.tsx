"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { SHOP_URL, products } from "@/data/site";

export type AccordionItem = { title: string; body: string };

export function Accordion({
  items,
  idPrefix,
  numbered = false,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  idPrefix: string;
  numbered?: boolean;
  defaultOpen?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  return (
    <div className="border-t border-mist">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${idPrefix}-button-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <div key={item.title} className="border-b border-mist">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <span className="flex items-baseline gap-4">
                  {numbered && (
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-semibold text-caramel"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span className="font-display text-[1.45rem] leading-snug font-medium md:text-2xl">
                    {item.title}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-olive transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
                open
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[62ch] pb-7 pl-0 text-muted-foreground md:pl-10">
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function RetailCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const items = products.filter((product) => product.image).slice(0, 4);

  function scrollBy(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
          Speciality Retail Products
        </h2>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Scroll products left"
            onClick={() => scrollBy(-1)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-mist bg-background transition-colors hover:border-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll products right"
            onClick={() => scrollBy(1)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-mist bg-background transition-colors hover:border-ink"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        style={{ scrollbarWidth: "none" }}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((product) => (
          <a
            key={product.code}
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-[15rem] shrink-0 snap-start outline-none sm:w-[17rem]"
            aria-label={`${product.name} (opens our external store)`}
          >
            <div className="relative aspect-square overflow-hidden border border-mist bg-card">
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="272px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
            <h3 className="mt-4 font-display text-xl leading-snug font-medium group-hover:underline group-hover:underline-offset-4">
              {product.name}
            </h3>
            <p className="mt-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="text-muted-foreground">{product.category}</span>
              <span className="font-semibold">{product.price}</span>
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
