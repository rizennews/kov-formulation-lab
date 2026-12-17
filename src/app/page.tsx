import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import { CtaBand } from "@/components/bands";
import { Button } from "@/components/ui/button";
import CategoryTiles from "@/components/category-tiles";
import { services, shopProducts, testimonials } from "@/data/site";
import { slugify } from "@/lib/shop";

const reveal = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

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

/**
 * Category tiles (AB pattern). Main images are vertical in-use/editorial
 * shots in public/images/categories/; mini cards use the product library.
 * NOTE: All tile mini cards currently use AB-branded reference product
 * images (public/images/products/face|hair|body/) as placement placeholders
 * until the real KOV product photos arrive, replace before launch. The
 * Hair tile main image is also a placeholder pending a hair editorial shoot.
 */
const tiles: Tile[] = [
  {
    label: "Face",
    image: "/images/categories/face-serum-application.jpg",
    alt: "Woman applying facial serum with a dropper to her temple, eyes closed",
    position: "center 38%",
    cta: "Shop all face",
    href: "/shop",
    cards: [
      {
        name: "The Rich Cream",
        image: "/images/products/face/the-rich-cream.webp",
        href: "/shop",
      },
      {
        name: "The Cream",
        image: "/images/products/face/the-cream.webp",
        href: "/shop",
      },
      {
        name: "The Serum",
        image: "/images/products/face/the-serum.webp",
        href: "/shop",
      },
      {
        name: "The Rich Eye Cream",
        image: "/images/products/face/the-rich-eye-cream.webp",
        href: "/shop",
      },
      {
        name: "The Retinol Serum",
        image: "/images/products/face/the-retinol-serum.webp",
        href: "/shop",
      },
    ],
  },
  {
    label: "Hair",
    image: "/images/lab/lab-08.jpg",
    alt: "KOV product bottles arranged in a row on a white backdrop",
    cta: "Shop all hair",
    href: "/shop",
    cards: [
      {
        name: "The Rich Shampoo",
        image: "/images/products/hair/the-rich-shampoo.webp",
        href: "/shop",
      },
      {
        name: "The Scalp Treatment",
        image: "/images/products/hair/the-scalp-treatment.webp",
        href: "/shop",
      },
      {
        name: "The Rich Conditioner",
        image: "/images/products/hair/the-rich-conditioner.webp",
        href: "/shop",
      },
      {
        name: "The Leave-In Hair Treatment",
        image: "/images/products/hair/the-leave-in-hair-treatment.webp",
        href: "/shop",
      },
    ],
  },
  {
    label: "Body",
    image: "/images/categories/body-shoulder-application.webp",
    alt: "Hand resting on a glistening shoulder and neck in profile",
    cta: "Shop all body",
    href: "/shop",
    cards: [
      {
        name: "The Body Cream",
        image: "/images/products/body/the-body-cream.webp",
        href: "/shop",
      },
      {
        name: "The Body Oil",
        image: "/images/products/body/the-body-oil.webp",
        href: "/shop",
      },
      {
        name: "The Geranium Rose Body Cream",
        image: "/images/products/body/the-geranium-rose-body-cream.webp",
        href: "/shop",
      },
      {
        name: "The Geranium Rose Body Oil",
        image: "/images/products/body/the-geranium-rose-body-oil.webp",
        href: "/shop",
      },
    ],
  },
  {
    label: "Your Brand",
    image: "/images/categories/lab-pipette-filling.jpg",
    alt: "Pipette adding liquid to sample tubes beside an amber glass bottle in the lab",
    position: "35% center",
    cta: "Start your run",
    href: "/contact",
    cards: [
      {
        name: "Pump Bottles",
        image: "/images/products/face/the-rich-cream.webp",
        href: "/contact",
      },
      {
        name: "Dropper Bottles",
        image: "/images/products/face/the-retinol-serum.webp",
        href: "/contact",
      },
      {
        name: "Jars",
        image: "/images/products/body/the-body-cream.webp",
        href: "/contact",
      },
      {
        name: "Tubes",
        image: "/images/products/hair/the-rich-conditioner.webp",
        href: "/contact",
      },
    ],
  },
  {
    label: "Bestsellers",
    image: "/images/categories/hand-holding-dropper-bottle.jpg",
    alt: "Hand holding an amber glass dropper bottle against a beige backdrop",
    cta: "Shop bestsellers",
    href: "/shop",
    cards: [
      {
        name: "The Serum",
        image: "/images/products/face/the-serum.webp",
        href: "/shop",
      },
      {
        name: "The Rich Cream",
        image: "/images/products/face/the-rich-cream.webp",
        href: "/shop",
      },
      {
        name: "The Body Oil",
        image: "/images/products/body/the-body-oil.webp",
        href: "/shop",
      },
      {
        name: "The Retinol Serum",
        image: "/images/products/face/the-retinol-serum.webp",
        href: "/shop",
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      {/* Hero, full-bleed image, left-aligned content (AB pattern) */}
      <section className="on-dark relative isolate overflow-hidden bg-ink text-sand">
        <Image
          src="/images/lab/lab-13.jpg"
          alt="The KOV retail line arranged on an amber backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Scrims: left for copy legibility, bottom for depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
        />

        <div className="page relative flex min-h-[32rem] items-center py-20 md:min-h-[36rem] md:py-28">
          <div className="max-w-[36rem]">
            <h1
              className="reveal max-w-[14ch] text-[clamp(2.7rem,6vw,4.75rem)] leading-[1.02]"
              style={reveal(0)}
            >
              Creating Beauty From Chemistry
            </h1>
            <p
              className="reveal mt-6 max-w-[54ch] text-lg text-grey"
              style={reveal(150)}
            >
              At KOV Formulation Laboratory, we work in a highly competitive
              field, so we&apos;re constantly investing in cutting-edge
              technology and research to make sure we stay ahead of the curve.
              Our commitment to uncompromised quality guarantees our success and
              your satisfaction.
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={reveal(300)}>
              <Button size="lg" asChild>
                <Link href="/contact">Request a formulation</Link>
              </Button>
              <Button variant="outline-dark" size="lg" asChild>
                <Link href="/shop">Browse the shop</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured band, text left, product image right (AB pattern) */}
      <section className="border-b border-mist bg-background">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex items-center px-5 py-12 md:px-8 md:py-16 lg:py-20">
            <div className="page md:mx-0">
              <h2 className="text-[clamp(1.6rem,4.4vw,2.6rem)] leading-[1.06] sm:whitespace-nowrap">
                Your brand, made in our lab.
              </h2>
              <p className="mt-5 max-w-[52ch] text-muted-foreground">
                Ready-made or bespoke skincare produced under your name,
                minimum 50 units, your packaging and your sizes, with stability
                testing and quality checks recorded at every stage.
              </p>
              <Button
                variant="outline"
                size="lg"
                className="mt-8 rounded-full"
                asChild
              >
                <Link href="/contact">Start a private-label run</Link>
              </Button>
            </div>
          </div>
          <div className="relative flex items-end justify-center gap-6 px-5 py-8 sm:gap-10 md:px-8 lg:px-12 lg:py-16">
            <Image
              src="/images/products/face-body-cleanser-cutout.png"
              alt="KOV Deep Exfoliating Face & Body Cleanser pump bottle"
              width={324}
              height={1170}
              className="h-56 w-auto object-contain [filter:drop-shadow(0_20px_20px_rgba(71,32,0,0.18))] sm:h-64 lg:h-[19rem]"
            />
            <Image
              src="/images/products/night-repair-cream-cutout.png"
              alt="KOV Night Repair Cream jar"
              width={1284}
              height={1266}
              className="h-36 w-auto object-contain [filter:drop-shadow(0_20px_20px_rgba(71,32,0,0.18))] sm:h-44 lg:h-[13rem]"
            />
          </div>
        </div>
      </section>

      {/* Category tiles, hover/tap expands the tile and reveals products (AB pattern) */}
      <CategoryTiles tiles={tiles} />

      {/* Services */}
      <section className="bg-background">
        <div className="page py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-[.9fr_1.1fr] md:items-end">
            <h2 className="text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.06]">
              What the lab does
            </h2>
            <p className="max-w-[54ch] text-muted-foreground">
              Three ways to work with us: develop something new, manufacture
              something you already have, or buy our retail line direct.
            </p>
          </div>

          <div className="mt-12 border-t border-mist">
            {services.map((service) => (
              <article
                key={service.title}
                className="grid gap-4 border-b border-mist py-8 md:grid-cols-[.9fr_1.1fr_auto] md:items-baseline md:gap-10"
              >
                <h3 className="font-display text-[1.75rem] leading-tight font-medium">
                  {service.title}
                </h3>
                <p className="max-w-[58ch] text-muted-foreground">
                  {service.summary}
                </p>
                <Link
                  href="/services"
                  className="text-link text-sm whitespace-nowrap"
                >
                  See all services
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Retail line */}
      <section className="on-dark border-t border-panel bg-ink text-sand">
        <div className="page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="max-w-[16ch] text-[clamp(2rem,3.8vw,3rem)] leading-[1.06]">
                The retail line
              </h2>
              <p className="mt-4 max-w-[48ch] text-grey">
                Scrubs, serums, and targeted treatments made in our own lab,
                sold in pharmacies, supermarkets, and online.
              </p>
            </div>
            <Link href="/shop" className="text-link text-sm">
              All products
            </Link>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {shopProducts.filter((p) => p.bestseller).slice(0, 4).map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial, single feature quote (Attio pattern) */}
      <section className="border-t border-mist bg-background">
        <div className="page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden bg-taupe lg:aspect-[3/4] lg:max-h-[30rem]">
            <Image
              src="/images/testimonials/client-applying-serum.jpg"
              alt="Close-up of a woman applying serum with a dropper at her temple"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              style={{ objectPosition: "25% center" }}
              className="object-cover grayscale"
            />
          </div>

          <figure>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-olive uppercase">
              Client words
            </p>
            <blockquote className="mt-5 font-display text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.3]">
              &ldquo;{testimonials[0].quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold">{testimonials[0].name}</span>
              <span className="text-muted-foreground">
                , {testimonials[0].role}
              </span>
            </figcaption>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dashed border-mist pt-5 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                What they start with
              </span>
              <span>Private label</span>
              <span>Formulation</span>
              <span>50-unit runs</span>
            </div>

            <Link
              href="/testimonials"
              className="text-link mt-8 inline-block text-sm"
            >
              Read all testimonials
            </Link>
          </figure>
        </div>
      </section>

      <CtaBand
        title="Tell us what you want to make."
        text="Bring the brief: a product idea, an existing formula that needs a new process, or a ready-made line to put your name on. We will tell you what it takes."
        buttonLabel="Request a formulation"
      />
    </>
  );
}
