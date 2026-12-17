import Image from "next/image";
import { SHOP_URL, type Product } from "@/data/site";

export default function ProductCard({ product }: { product: Product }) {
  const labelColor = product.onDark ? "text-sand" : "text-ink";

  return (
    <a
      href={SHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group block outline-none"
    >
      <div
        className="relative flex aspect-4/5 flex-col justify-between overflow-hidden border border-mist p-4 transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-primary"
        style={{ backgroundColor: product.tone }}
      >
        {product.image && (
          <>
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-ink/10"
            />
          </>
        )}
        {!product.image && (
          <span
            className={`relative z-10 text-[11px] font-semibold tracking-[0.14em] ${labelColor}`}
          >
            {product.code}
          </span>
        )}
        <span
          className={`relative z-10 mt-auto text-[11px] font-semibold tracking-[0.14em] uppercase ${labelColor}`}
        >
          {product.category}
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[1.4rem] leading-snug font-medium">
          {product.name}
        </h3>
        <span className="shrink-0 text-sm font-semibold">{product.price}</span>
      </div>
      <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm opacity-70 underline decoration-mist underline-offset-4 transition group-hover:opacity-100 group-hover:decoration-olive">
        View product
        <svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4.5 1.5H10.5V7.5" />
          <path d="M10.5 1.5L5 7" />
          <path d="M9 8.5v2H1.5V3h2" />
        </svg>
        <span className="sr-only">(opens our external store)</span>
      </span>
    </a>
  );
}
