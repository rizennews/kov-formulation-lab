"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

type TileCard = {
  name: string;
  image: string;
  href: string;
  contain?: boolean;
};

type Tile = {
  label: string;
  image: string;
  alt: string;
  position?: string;
  cta: string;
  href: string;
  cards: TileCard[];
};

/** Entrance delays on hover/focus (desktop ≥lg). */
const staggerDelays = [
  "lg:group-hover:delay-100 lg:group-focus-within:delay-100",
  "lg:group-hover:delay-200 lg:group-focus-within:delay-200",
  "lg:group-hover:delay-300 lg:group-focus-within:delay-300",
  "lg:group-hover:delay-[400ms] lg:group-focus-within:delay-[400ms]",
];

/** Entrance delays when a tile is tapped open (mobile/tablet <lg). */
const openDelays = ["delay-100", "delay-200", "delay-300", "delay-[400ms]"];

/**
 * Category tiles (AB pattern).
 * - Desktop (≥lg): hovering a tile expands it (`flex-grow`), switches the
 *   photo to colour, and cascades the product cards in one by one.
 * - Mobile/tablet (<lg): tiles stack as full-width rows; the chevron chip
 *   toggles the tile open with the same colour + staggered-card animation.
 */
export default function CategoryTiles({ tiles }: { tiles: Tile[] }) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);

  return (
    <section
      aria-label="Shop by category"
      className="overflow-hidden border-b border-mist bg-white"
    >
      <h2 className="sr-only">Shop by category</h2>
      <div className="grid grid-cols-1 gap-[3px] lg:flex lg:h-[34rem]">
        {tiles.map((tile) => {
          const isOpen = openLabel === tile.label;
          const panelId = `tile-products-${tile.label
            .toLowerCase()
            .replace(/\s+/g, "-")}`;
          return (
            <article
              key={tile.label}
              className="group relative aspect-[2/1] min-w-0 basis-0 overflow-hidden bg-taupe sm:aspect-[21/9] lg:aspect-auto lg:[flex-grow:1] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:[flex-grow:2.6] lg:focus-within:[flex-grow:2.6] motion-reduce:transition-none"
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                style={
                  tile.position ? { objectPosition: tile.position } : undefined
                }
                className={`object-cover transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-within:scale-[1.04] group-focus-within:grayscale-0 motion-reduce:transition-none ${
                  isOpen ? "scale-[1.04] grayscale-0" : "grayscale"
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-ink/30 transition duration-700 group-hover:via-transparent motion-reduce:transition-none"
              />
              <h3
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-start pl-5 text-left text-sm font-semibold tracking-[0.3em] text-white uppercase md:text-base lg:justify-center lg:px-3 lg:text-center"
                style={{ textShadow: "0 1px 16px rgba(71, 32, 0, 0.55)" }}
              >
                {tile.label}
              </h3>

              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-3">
                <div className="flex justify-end">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={
                      isOpen
                        ? `Hide ${tile.label} products`
                        : `Show ${tile.label} products`
                    }
                    onClick={() =>
                      setOpenLabel(isOpen ? null : tile.label)
                    }
                    className="flex items-center justify-center rounded-md bg-white/30 p-2 text-white backdrop-blur-sm transition hover:bg-white/45 lg:hidden"
                  >
                    {isOpen ? (
                      <ChevronDown className="size-4" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="size-4" aria-hidden="true" />
                    )}
                  </button>
                  <Link
                    href={tile.href}
                    aria-label={tile.cta}
                    className="hidden items-center justify-center rounded-full bg-white/85 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-ink uppercase backdrop-blur-sm transition hover:bg-white motion-reduce:transition-none lg:flex lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
                  >
                    {tile.cta}
                  </Link>
                </div>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none lg:grid-rows-[1fr] lg:opacity-100 lg:visible ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 visible"
                      : "grid-rows-[0fr] opacity-0 invisible"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex gap-2">
                      {tile.cards.map((card, index) => (
                        <Link
                          key={card.name}
                          href={card.href}
                          aria-label={card.name}
                          className={`min-w-0 flex-1 bg-background/85 backdrop-blur-sm transition duration-500 hover:bg-background motion-reduce:transition-none ${
                            isOpen
                              ? `translate-y-0 opacity-100 ${openDelays[index] ?? ""}`
                              : "translate-y-3 opacity-0"
                          } lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 ${staggerDelays[index] ?? ""}`}
                        >
                          <span className="relative block aspect-square overflow-hidden lg:aspect-[3/4]">
                            <Image
                              src={card.image}
                              alt={card.name}
                              fill
                              sizes="(min-width: 1024px) 180px, 160px"
                              className={
                                card.contain
                                  ? "bg-white object-contain p-2"
                                  : "object-cover"
                              }
                            />
                          </span>
                          <span className="block px-2 pt-2 pb-2.5 text-center text-[10px] leading-tight font-semibold tracking-[0.14em] text-ink uppercase">
                            {card.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
