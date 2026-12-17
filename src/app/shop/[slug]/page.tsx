import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Star } from "lucide-react";
import { shopProducts } from "@/data/site";
import { getProductBySlug, slugify } from "@/lib/shop";
import NotifyMe from "@/components/cart/notify-me";
import ProductPurchase from "@/components/cart/product-purchase";
import { ProductDetailsAccordion, ProductReviews } from "@/components/product/product-sections";
import ProductCard from "@/components/product-card";
import ProductGallery from "@/components/product/product-gallery";
import StickyProductBar from "@/components/product/sticky-product-bar";
import RecentlyViewed from "@/components/product/recently-viewed";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopProducts.map((p) => ({ slug: slugify(p.name) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: `${product.name} - ${product.descriptor}. ${product.price} / ${product.size}.`,
    alternates: { canonical: `/shop/${slug}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = shopProducts.filter((p) => p.category === product.category && slugify(p.name) !== slug).slice(0, 4);

  return (
    <section className="bg-background">
      <div className="page py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs">
            <li><Link href="/" className="text-muted-foreground hover:text-ink">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5 text-olive" /></li>
            <li><Link href="/shop" className="text-muted-foreground hover:text-ink">Shop</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5 text-olive" /></li>
            <li aria-current="page" className="font-semibold text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery
            images={product.images?.length ? product.images : [product.image]}
            alt={`${product.name} ${product.descriptor}`}
            badge={product.inStock === false ? "Out of stock" : product.badge}
          />

          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">{product.category}</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.05]">{product.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{product.descriptor}</p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <span className="text-xl font-semibold">{product.price}</span>
              <span className="text-muted-foreground">{product.size}</span>
              {product.rating && (
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Star className="size-4 fill-ink text-ink" aria-hidden="true" />
                  {product.rating}
                </span>
              )}
            </div>

            <div className="mt-8 border-t border-mist pt-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Formulated and made in our Tema laboratory. This product is available for retail purchase and can also be developed as part of a private-label range.
              </p>
              <div className="mt-6">
                <ProductPurchase product={product} />
              </div>
              <div className="mt-4">
                <Link href="/contact" className="text-sm text-link">Private-label enquiry</Link>
              </div>
              {product.inStock === false && <NotifyMe productName={product.name} />}
            </div>

            <div className="mt-8 grid gap-3 border-t border-mist pt-6 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Category:</span> {product.category}</p>
              <p><span className="font-medium text-foreground">Size:</span> {product.size}</p>
              <p><span className="font-medium text-foreground">Availability:</span> {product.inStock === false ? "Out of stock" : "In stock"}</p>
            </div>

            <ProductDetailsAccordion productName={product.name} category={product.category} />
          </div>
        </div>

        <ProductReviews productSlug={slug} productName={product.name} />

        <RecentlyViewed currentSlug={slug} />

        {related.length > 0 && (
          <div className="mt-16 border-t border-mist pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl">Frequently bought together</h2>
              <Link href="/shop" className="text-link text-sm">View all</Link>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Customers often pair this with these products.</p>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.slice(0, 2).map((p) => <ProductCard key={`bundle-${p.name}`} product={p} />)}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16 border-t border-mist pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl">Related products</h2>
              <Link href="/shop" className="text-link text-sm">View all</Link>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.name} product={p} />)}
            </div>
          </div>
        )}
      </div>
      <StickyProductBar product={product} />
    </section>
  );
}
