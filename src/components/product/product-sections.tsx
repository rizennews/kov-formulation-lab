"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Review = {
  name: string;
  rating: number;
  comment: string;
  date: string;
};

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`size-4 ${n <= value ? "fill-ink text-ink" : "text-mist"}`} />
      ))}
    </div>
  );
}

export function ProductDetailsAccordion({ productName, category }: { productName: string; category: string }) {
  const [open, setOpen] = useState<string | null>("details");
  const items = [
    {
      id: "details",
      title: "Product details",
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            {productName} is formulated and produced at KOV Formulation Laboratory in Tema, Ghana. Each batch is made with quality checks recorded at every stage.
          </p>
          <p>
            Suitable for {category.toLowerCase()} care routines. For wholesale or private-label versions of this product, contact our team.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Made in Ghana</li>
            <li>Batch-tracked production</li>
            <li>Available for retail and private-label enquiries</li>
          </ul>
        </div>
      ),
    },
    {
      id: "delivery",
      title: "Delivery & returns",
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p><span className="font-medium text-foreground">Delivery:</span> Orders are confirmed by our team after checkout. Delivery within Tema/Accra is typically arranged within 1–3 working days; other locations may take longer.</p>
          <p><span className="font-medium text-foreground">Pickup:</span> Pickup can be arranged after confirmation.</p>
          <p><span className="font-medium text-foreground">Returns:</span> For hygiene and safety reasons, opened personal care products cannot be returned. If you receive a damaged or incorrect item, contact us within 48 hours and we’ll make it right.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-8 border-t border-mist">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className="border-b border-mist">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : item.id)}
            >
              <span className="text-sm font-semibold">{item.title}</span>
              <ChevronDown className={`size-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && <div className="pb-5">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function ProductReviews({ productSlug, productName }: { productSlug: string; productName: string }) {
  const storageKey = `kov-reviews-${productSlug}`;
  const seed: Review[] = [
    { name: "Ama K.", rating: 5, comment: `${productName} feels great on my skin. I love the texture and the finish.`, date: "2026-02-10" },
    { name: "Naa D.", rating: 4, comment: "Good quality and it arrived well packaged. I would buy again.", date: "2026-01-22" },
  ];
  const [reviews, setReviews] = useState<Review[]>(seed);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as Review[];
        if (Array.isArray(saved) && saved.length) setReviews([...saved, ...seed]);
      }
    } catch {}
  }, [storageKey]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    const review: Review = { name: name.trim(), rating, comment: comment.trim(), date: new Date().toISOString().slice(0, 10) };
    const next = [review, ...reviews];
    setReviews(next);
    try {
      const raw = localStorage.getItem(storageKey);
      const saved = raw ? (JSON.parse(raw) as Review[]) : [];
      localStorage.setItem(storageKey, JSON.stringify([review, ...(Array.isArray(saved) ? saved : [])]));
    } catch {}
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 2500);
  }

  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "0.0";

  return (
    <section className="mt-14 border-t border-mist pt-10" id="reviews">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Reviews</p>
          <h2 className="mt-2 font-display text-3xl">What customers say</h2>
        </div>
        <div className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{avg}</span> / 5 · {reviews.length} review{reviews.length === 1 ? "" : "s"}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_.9fr]">
        <div className="space-y-6">
          {reviews.map((r, i) => (
            <article key={`${r.name}-${r.date}-${i}`} className="border-b border-mist pb-6">
              <div className="flex items-center justify-between gap-3">
                <Stars value={r.rating} />
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.comment}</p>
              <p className="mt-3 text-sm font-medium">{r.name}</p>
            </article>
          ))}
        </div>

        <form onSubmit={submit} className="self-start border border-mist bg-card/30 p-6">
          <h3 className="font-display text-2xl">Write a review</h3>
          <div className="mt-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="review-name">Name</Label>
              <Input id="review-name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-rating">Rating</Label>
              <select
                id="review-rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="h-10 w-full border border-mist bg-transparent px-3 text-sm"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} star{n === 1 ? "" : "s"}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-comment">Review</Label>
              <textarea
                id="review-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                rows={4}
                className="w-full border border-mist bg-transparent px-3 py-2 text-sm outline-none"
                placeholder="Share your experience..."
              />
            </div>
            {submitted && <p className="text-sm text-caramel">Thanks for your review (saved locally for demo).</p>}
            <Button type="submit">Submit review</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
