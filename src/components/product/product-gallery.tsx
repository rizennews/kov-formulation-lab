"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
  badge,
}: {
  images: string[];
  alt: string;
  badge?: string;
}) {
  const safeImages = images.length ? images : [];
  const [active, setActive] = useState(0);
  const current = safeImages[Math.min(active, safeImages.length - 1)];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden bg-card">
        {current && (
          <Image
            src={current}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-8 sm:p-12"
          />
        )}
        {badge && (
          <span className="absolute top-4 left-4 rounded-sm bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {safeImages.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === active}
              className={`relative aspect-square overflow-hidden border bg-card ${i === active ? "border-ink" : "border-mist hover:border-olive"}`}
            >
              <Image src={img} alt="" fill sizes="120px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
