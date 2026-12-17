export const contact = {
  addressLine1: "Tema, Ghana",
  addressLine2: "",
  email: "info@kovformulationlab.com",
  phonePrimary: "+233 (0)53 053 3228",
  phonePrimaryHref: "tel:+233530533228",
  phoneSecondary: "+233 24 546 6878",
  phoneSecondaryHref: "tel:+233245466878",
  instagramHandle: "@kovformulationlab",
  instagramUrl: "https://www.instagram.com/kovformulationlab/",
  linkedinUrl: "https://www.linkedin.com/company/kov-formulation-laboratory/",
};

/** External store, confirm this URL points at the live shop. */
export const SHOP_URL = "https://kovformulationlab.com/shop";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    title: "Formulation & process transfer",
    summary:
      "Bespoke product development for the exact product you have in mind, researched, tested, documented, and moved into market production.",
    details: [
      "Brief development and ingredient sourcing",
      "Bespoke formula built to your price point and market",
      "Stability and quality testing before scale-up",
      "Process transfer documentation for production",
    ],
  },
  {
    title: "Contract & private-label manufacturing",
    summary:
      "Production support for beauty entrepreneurs, ready-made formulas with your name on them, or your own formula produced at scale.",
    details: [
      "Ready-made options with customisable packaging and sizes",
      "Minimum order from 50 units",
      "Batch production with quality checks",
      "Flexible fills: jars, tubes, bottles, sachets",
    ],
  },
  {
    title: "Specialty skincare retail",
    summary:
      "Our own line of body scrubs, brightening and under-eye serums, and blemish- and acne-targeted treatments, for retail and wholesale.",
    details: [
      "Body scrubs and polishes",
      "Brightening and under-eye serums",
      "Blemish- and acne-targeted treatments",
      "Wholesale supply for shops and pharmacies",
    ],
  },
];

export const processSteps = [
  {
    title: "Brief & discovery",
    text: "You tell us the product, the market, the price point, and the claims you want to make.",
  },
  {
    title: "Research & formulation",
    text: "We build candidate formulas in the lab, working through actives, texture, and preservation.",
  },
  {
    title: "Stability & quality testing",
    text: "Each candidate is tested for stability, safety, and performance before anything is produced at volume.",
  },
  {
    title: "Sample approval",
    text: "You test the sample. We revise until the formula is signed off, nothing moves before that.",
  },
  {
    title: "Process transfer",
    text: "The approved formula and its process documentation are transferred to production.",
  },
  {
    title: "Manufacturing & delivery",
    text: "Batch production, filling, packaging, and delivery, with quality checks recorded at every stage.",
  },
];

export type Product = {
  name: string;
  category: string;
  price: string;
  code: string;
  tone: string;
  onDark: boolean;
  image?: string;
};

/** Sample catalogue, replace with the live product list and prices. */
export const products: Product[] = [
  {
    name: "Coffee & Shea Body Scrub",
    category: "Body scrub",
    price: "GH₵ 85",
    code: "KOV-SRB-01",
    image: "/images/products/face-body-scrub-full.jpg",
    tone: "#d1cac1",
    onDark: false,
  },
  {
    name: "Radiance Under-Eye Serum",
    category: "Serum",
    price: "GH₵ 150",
    code: "KOV-SRM-02",
    image: "/images/products/reviving-face-serum-full.jpg",
    tone: "#c0bfbc",
    onDark: false,
  },
  {
    name: "Blemish Control Serum",
    category: "Serum",
    price: "GH₵ 140",
    code: "KOV-SRM-03",
    image: "/images/products/face-body-oil-full.jpg",
    tone: "#b7b6b4",
    onDark: false,
  },
  {
    name: "Acne Clarifying Gel",
    category: "Targeted treatment",
    price: "GH₵ 120",
    code: "KOV-TRT-04",
    image: "/images/products/cleanser-mockup.jpg",
    tone: "#73684d",
    onDark: true,
  },
  {
    name: "Cocoa Butter Body Cream",
    category: "Body cream",
    price: "GH₵ 110",
    code: "KOV-CRM-05",
    tone: "#dddad6",
    onDark: false,
  },
  {
    name: "Papaya Brightening Soap",
    category: "Cleanser",
    price: "GH₵ 45",
    code: "KOV-CLN-06",
    tone: "#483321",
    onDark: true,
  },
  {
    name: "Charcoal Detox Mask",
    category: "Mask",
    price: "GH₵ 95",
    code: "KOV-MSK-07",
    tone: "#413b35",
    onDark: true,
  },
  {
    name: "Body Scrub, Wholesale 1L",
    category: "Wholesale",
    price: "GH₵ 320",
    code: "KOV-WHL-08",
    tone: "#3c2e22",
    onDark: true,
  },
];

export type ShopVariant = {
  label: string;
  price: string;
  size: string;
  stock: number;
};

export type ShopProduct = {
  name: string;
  category: "Face" | "Hair" | "Body";
  descriptor: string;
  price: string;
  size: string;
  rating?: number;
  badge?: string;
  bestseller?: boolean;
  image: string;
  images?: string[];
  inStock?: boolean;
  stock?: number;
  variants?: ShopVariant[];
};

/**
 * Shop page catalogue, placement placeholders using the supplied reference
 * product images (public/images/products/face|hair|body/). Replace names,
 * prices and images with the real KOV retail line before launch.
 */
export const shopProducts: ShopProduct[] = [
  {
    name: "The Rich Cream",
    category: "Face",
    descriptor: "Intensively hydrating face cream",
    price: "GH₵ 850",
    size: "50 ml",
    rating: 5,
    bestseller: true,
    image: "/images/products/face/the-rich-cream.webp",
  },
  {
    name: "The Cream",
    category: "Face",
    descriptor: "Lightweight everyday moisturising cream",
    price: "GH₵ 780",
    size: "50 ml",
    rating: 4.9,
    image: "/images/products/face/the-cream.webp",
  },
  {
    name: "The Serum",
    category: "Face",
    descriptor: "Advanced renewing face serum",
    price: "GH₵ 920",
    size: "30 ml",
    rating: 5,
    badge: "New",
    bestseller: true,
    image: "/images/products/face/the-serum.webp",
    images: [
      "/images/products/face/the-serum.webp",
      "/images/products/reviving-face-serum-full.jpg",
      "/images/products/serum-dropper-mockup.jpg",
    ],
    stock: 18,
    variants: [
      { label: "30 ml", price: "GH₵ 920", size: "30 ml", stock: 18 },
      { label: "50 ml", price: "GH₵ 1,350", size: "50 ml", stock: 7 },
    ],
  },
  {
    name: "The Rich Eye Cream",
    category: "Face",
    descriptor: "Deeply nourishing, smoothing & firming eye cream",
    price: "GH₵ 640",
    size: "15 ml",
    rating: 5,
    image: "/images/products/face/the-rich-eye-cream.webp",
    inStock: false,
  },
  {
    name: "The Retinol Serum",
    category: "Face",
    descriptor: "Refining night serum for smoother-looking skin",
    price: "GH₵ 880",
    size: "30 ml",
    rating: 4.8,
    bestseller: true,
    image: "/images/products/face/the-retinol-serum.webp",
  },
  {
    name: "The Rich Shampoo",
    category: "Hair",
    descriptor: "Gentle cleansing shampoo for all hair types",
    price: "GH₵ 420",
    size: "200 ml",
    rating: 4.9,
    image: "/images/products/hair/the-rich-shampoo.webp",
  },
  {
    name: "The Scalp Treatment",
    category: "Hair",
    descriptor: "Targeted treatment for a balanced scalp",
    price: "GH₵ 480",
    size: "50 ml",
    rating: 4.8,
    image: "/images/products/hair/the-scalp-treatment.webp",
  },
  {
    name: "The Rich Conditioner",
    category: "Hair",
    descriptor: "Nourishing conditioner for softness and shine",
    price: "GH₵ 450",
    size: "150 ml",
    rating: 4.9,
    image: "/images/products/hair/the-rich-conditioner.webp",
  },
  {
    name: "The Leave-In Hair Treatment",
    category: "Hair",
    descriptor: "Leave-in care for shine and manageability",
    price: "GH₵ 460",
    size: "100 ml",
    rating: 4.9,
    image: "/images/products/hair/the-leave-in-hair-treatment.webp",
  },
  {
    name: "The Body Cream",
    category: "Body",
    descriptor: "Rich all-over body cream",
    price: "GH₵ 620",
    size: "200 ml",
    rating: 5,
    image: "/images/products/body/the-body-cream.webp",
  },
  {
    name: "The Body Oil",
    category: "Body",
    descriptor: "Nourishing body oil for soft, supple skin",
    price: "GH₵ 540",
    size: "100 ml",
    rating: 4.9,
    bestseller: true,
    image: "/images/products/body/the-body-oil.webp",
  },
  {
    name: "The Geranium Rose Body Cream",
    category: "Body",
    descriptor: "Scented body cream with geranium and rose",
    price: "GH₵ 660",
    size: "200 ml",
    rating: 4.8,
    image: "/images/products/body/the-geranium-rose-body-cream.webp",
  },
  {
    name: "The Geranium Rose Body Oil",
    category: "Body",
    descriptor: "Scented body oil with geranium and rose",
    price: "GH₵ 580",
    size: "100 ml",
    rating: 4.9,
    image: "/images/products/body/the-geranium-rose-body-oil.webp",
  },
  {
    name: "Reviving Face Serum",
    category: "Face",
    descriptor: "Niacinamide, hyaluronic acid and vitamin C",
    price: "GH₵ 450",
    size: "50 ml",
    rating: 5,
    bestseller: true,
    image: "/images/lab/lab-05.jpg",
  },
  {
    name: "Night Repair Cream",
    category: "Face",
    descriptor: "Overnight repair cream for skin recovery",
    price: "GH₵ 480",
    size: "150 g",
    rating: 4.9,
    image: "/images/lab/lab-02.jpg",
  },
  {
    name: "Deep Exfoliating Face & Body Cleanser",
    category: "Body",
    descriptor: "Targets oily to acne prone skin",
    price: "GH₵ 320",
    size: "250 ml",
    rating: 4.8,
    image: "/images/lab/lab-01.jpg",
  },
  {
    name: "Inclusive Face | Body Oil",
    category: "Body",
    descriptor: "With vitamin E, rosehip and jojoba seed oil",
    price: "GH₵ 360",
    size: "50 ml",
    rating: 4.9,
    image: "/images/lab/lab-06.jpg",
  },
  {
    name: "Deep Exfoliating Face & Body Scrub",
    category: "Body",
    descriptor: "Deep exfoliating polish for face and body",
    price: "GH₵ 340",
    size: "150 g",
    rating: 4.9,
    image: "/images/lab/lab-04.jpg",
  },
  {
    name: "Gentle Glow Face | Body Cream",
    category: "Body",
    descriptor: "Gentle glow cream for face and body",
    price: "GH₵ 380",
    size: "150 g",
    rating: 4.8,
    image: "/images/lab/lab-03.jpg",
  },
  {
    name: "Super Duo Pack",
    category: "Body",
    descriptor: "The cleanser and care duo",
    price: "GH₵ 650",
    size: "2 pc",
    rating: 5,
    bestseller: true,
    image: "/images/products/super-duo-pack.jpg",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

/** Sample testimonials, replace with real client quotes before launch. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "We came in with a rough idea for a brightening serum and left with a stable formula, a first batch, and packaging we could actually sell. KOV handled the whole thing.",
    name: "Abena O.",
    role: "Beauty entrepreneur, Accra",
  },
  {
    quote:
      "The 50-unit minimum let us test the market without tying up capital. That first run sold out in three weeks and we reordered immediately.",
    name: "Nana K.",
    role: "Brand founder, Kumasi",
  },
  {
    quote:
      "Consistent quality on every restock. Our customers ask for the scrub by name, and we have never had to explain a batch difference.",
    name: "Kwame A.",
    role: "Pharmacy buyer, Tema",
  },
  {
    quote:
      "They transferred our existing formula to a new production process without a single failed batch. The documentation alone was worth it.",
    name: "Adwoa M.",
    role: "Production lead, Tema",
  },
  {
    quote:
      "We stocked the KOV retail line in two of our shops and it moves steadily, no long stories, no chasing suppliers. Restocks land when they say they will, and customers come back asking for the same products by name.",
    name: "Efua S.",
    role: "Cosmetics shop owner, Takoradi",
  },
  {
    quote:
      "For a chain our size, documentation matters as much as the product: batch numbers, barcodes, shelf-ready labelling. KOV supplies like a proper manufacturer, and quality has been consistent across every delivery so far.",
    name: "Maame E.",
    role: "Supermarket buyer, Accra",
  },
  {
    quote:
      "Working with KOV felt like having an in-house lab team. They guided us from concept to packaging, and the final product looked and performed exactly how we imagined.",
    name: "Selina D.",
    role: "Skincare brand owner, Accra",
  },
  {
    quote:
      "I brought them a rough idea for a body oil at a target price, and they came back with three samples within weeks. We picked one, tweaked the scent once, and the first production run sold through in under a month.",
    name: "Fiifi A.",
    role: "Brand founder, Sunyani",
  },
];
