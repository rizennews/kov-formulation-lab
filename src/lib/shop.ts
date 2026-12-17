import { shopProducts } from "@/data/site";

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProductBySlug(slug: string) {
  return shopProducts.find((p) => slugify(p.name) === slug);
}

export function priceNumber(price: string) {
  return parseFloat(price.replace(/[^0-9.]/g, "")) || 0;
}

export function formatGhs(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-GH", { maximumFractionDigits: 0 })}`;
}
