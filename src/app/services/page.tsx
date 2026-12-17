import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHeader } from "@/components/bands";
import { Accordion } from "@/components/services-interactive";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bespoke formulation and process transfer, contract and private-label manufacturing from 50 units, and specialty skincare retail, from our Tema lab.",
  alternates: { canonical: "/services" },
};

// KOV's 5 service areas (using the exact content provided)
const serviceItems = [
  {
    id: "01",
    title: "Formulation Development and Process Transfer",
    photo: "/images/services/service-formulation-development.jpg",
    alt: "Glass beaker with liquid being measured on a digital scale in a lab",
    description:
      "Our formulation development and process transfer service caters to clients seeking to bring their products to market efficiently.",
    subniches: ["Bespoke formulas", "Process transfer", "Market-ready products"],
  },
  {
    id: "02",
    title: "Manufacturing Services",
    photo: "/images/services/service-manufacturing.jpg",
    alt: "Pharmacist arranging product bottles on pharmacy shelves",
    description:
      "With our manufacturing services, clients benefit from state-of-the-art facilities and expert personnel to efficiently produce their goods.",
    subniches: ["State-of-the-art facilities", "Expert personnel", "Efficient production"],
  },
  {
    id: "03",
    title: "Training and Development",
    photo: "/images/services/service-training-development.jpg",
    alt: "Scientists working together in a modern laboratory",
    description:
      "Our program equips individuals and businesses with the knowledge and skills to create high-quality, innovative, and compliant skincare products, offering hands-on experience and industry insights.",
    subniches: ["Hands-on training", "Industry insights", "Compliant products"],
  },
  {
    id: "04",
    title: "Manufacturing Consulting",
    photo: "/images/services/service-manufacturing-consulting.jpg",
    alt: "Team members reviewing work together on a laptop",
    description:
      "From selecting manufacturing partners to ensuring quality control and regulatory compliance, we help streamline your journey to creating high-quality, market-ready skincare products.",
    subniches: ["Partner selection", "Quality control", "Regulatory compliance"],
  },
  {
    id: "05",
    title: "Quality Testing and Regulatory Assistance",
    photo: "/images/services/service-quality-testing.jpg",
    alt: "Researcher recording data in a laboratory setting",
    description:
      "We ensure your formulations meet industry standards through thorough testing and help navigate regulatory requirements, ensuring safety, compliance, and market readiness.",
    subniches: ["Standards testing", "Regulatory navigation", "Market readiness"],
  },
];

type ServiceItem = (typeof serviceItems)[number];

function ServiceCard({
  item,
  featured = false,
}: {
  item: ServiceItem;
  featured?: boolean;
}) {
  return (
    <article
      className={
        featured
          ? "group grid grid-cols-1 gap-5 sm:grid-cols-[1.35fr_1fr] lg:col-span-3 lg:col-start-2 lg:grid-cols-3 lg:gap-6"
          : "group grid grid-cols-1 gap-5 sm:grid-cols-[1.1fr_1fr] lg:col-span-2 lg:grid-cols-2 lg:gap-6"
      }
    >
      {/* Left: light-gray matted frame with centered rounded photo */}
      <div
        className={`flex items-center justify-center rounded-xl bg-[#f3f3f2] p-7 transition-colors duration-300 group-hover:bg-[#ececea] sm:p-8 lg:p-10 ${
          featured ? "lg:col-span-2 lg:px-16 lg:py-11" : ""
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-lg shadow-xs ${
            featured ? "aspect-[16/9] max-w-md" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={item.photo}
            alt={item.alt}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                : "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Right: index at top, title + description + tags at bottom */}
      <div className="flex flex-col justify-between py-1">
        <span className="font-sans text-xs tracking-wider text-[#b5b5b0]">
          {item.id}
        </span>

        <div className="mt-6 sm:mt-8">
          <h2 className="font-sans text-[15px] font-semibold leading-snug text-ink md:text-base">
            {item.title}
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            {item.description}
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-olive">
            {item.subniches.join(" • ")}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        breadcrumb
        title="Services"
        lead="From a first brief to a finished, packaged product, formulated, tested, and manufactured in our Tema lab."
      />

      {/* 3-row staggered grid (2-1-2 asymmetric layout) */}
      <section className="bg-white py-16 md:py-24">
        <div className="page">
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-y-16">
            <ServiceCard item={serviceItems[0]} />
            <ServiceCard item={serviceItems[1]} />
            <ServiceCard item={serviceItems[2]} featured />
            <ServiceCard item={serviceItems[3]} />
            <ServiceCard item={serviceItems[4]} />
          </div>
        </div>
      </section>

      {/* Our Reach */}
      <section className="border-t border-mist bg-background">
        <div className="page py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.35fr_0.65fr] md:items-start md:gap-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-caramel uppercase">
                Our Reach
              </p>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08]">
                Built on trust and results.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                { value: "245+", label: "Products Formulated" },
                { value: "128+", label: "Happy Clients" },
                { value: "6+", label: "Years of Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-5xl leading-none font-medium text-espresso md:text-6xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm tracking-[0.06em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Development Road map */}
      <section className="border-t border-mist bg-background">
        <div className="page py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-caramel uppercase">
                How we work
              </p>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08]">
                Product Development Road map
              </h2>
            </div>

            <Accordion
              idPrefix="roadmap"
              numbered
              items={[
                {
                  title: "Consulting",
                  body: "We offer full consultation on all forms of cosmetic needs. Schedule a free one-on-one consultation to discuss your project concept with our expert chemists. We collaborate with you to create personalized products tailored to your brand's specific needs.",
                },
                {
                  title: "R&D of Custom Formulation Design",
                  body: "Our expertise translates your vision into high-quality, stable formulations you'll love. Our dedicated team will transform your ideas into an innovative concept, create a product formula, create the real design, and send prototype samples to you for evaluation and feedback. We are committed to providing our customers with high-quality, safe, and innovative product formulations that are targeted at a specific brand. Our clients own their brands with a research formulation specific to their needs.",
                },
                {
                  title: "New Product Development",
                  body: "The formulation process can take 4 to 16 weeks, depending on the product and service. This includes R&D, product design, formula adjustments, and manufacturing optimization.",
                },
                {
                  title: "Prototype Testing, Evaluation, & Formula Transfer",
                  body: "We conduct meticulous tests to optimize shelf life so you can deliver quality. Once your trial samples/prototype batches have been tested and approved, we will send you a final official formula to guide your formulation and manufacturing processes. We also help you get your products to market by implementing stringent quality control, registration, and regulatory and safety compliance procedures.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-mist bg-background">
        <div className="page py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-caramel uppercase">
                FAQ
              </p>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08]">
                Most frequent questions and answers
              </h2>
            </div>

            <Accordion
              idPrefix="faq"
              items={[
                {
                  title: "What types of skincare products can you develop?",
                  body: "We formulate a wide range of products, including face serums, moisturizers, cleansers, toners, sunscreens, exfoliants, masks, and body care products.",
                },
                {
                  title: "Do you develop Custom Formulations?",
                  body: "Yes, we offer custom formulation services tailored to your brand's unique needs, ensuring your product stands out in the market.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA band */}
      <CtaBand
        title="Boost Your Brand's Confidence."
        text="Partner with Us!"
        buttonLabel="Book Us"
      />
    </>
  );
}