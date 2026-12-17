import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHeader } from "@/components/bands";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "KOV Formulation Laboratory is a private research and development lab developing cosmetics and personal care products for specific brand needs, from concept to final formula.",
  alternates: { canonical: "/about" },
};

const panels = [
  {
    src: "/images/categories/lab-pipette-filling.jpg",
    alt: "Pipette adding liquid to sample tubes beside an amber glass bottle",
    caption: "Formulation bench",
  },
  {
    src: "/images/about/pharmacist-in-pharmacy.jpg",
    alt: "Woman pharmacist in a white coat behind a pharmacy counter",
    caption: "Quality control & assurance",
  },
  {
    src: "/images/lab/lab-08.jpg",
    alt: "The KOV product range arranged together on a white backdrop",
    caption: "Production & filling",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb
        title="About Us"
        lead="From concept to final formula, we work with you to create skincare products that meet the highest standards of quality, safety, and performance, each one carefully built to protect your brand’s reputation and deliver results your customers can feel."
      />

      {/* Our Story */}
      <section className="bg-background">
        <div className="page grid gap-10 py-16 md:grid-cols-[.8fr_1.2fr] md:gap-16 md:py-24">
          <h2 className="max-w-[16ch] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
            Our Story
          </h2>
          <div className="max-w-[62ch] space-y-5 text-muted-foreground">
            <p>
              KOV Formulation Laboratory is a private research and development
              lab focused on developing cosmetics and personal care products
              for specific brand needs.
            </p>
            <p>
              Our mission is to revolutionize the research and cosmetics
              industry by developing high-quality, safe, and sustainable
              products suitable for our customers’ brand identity and
              providing a comprehensive set of end-to-end innovative
              formulations to drive passion, ownership, and innovation for
              beauty entrepreneurs.
            </p>
          </div>
        </div>
      </section>

      {/* Inspiration behind our establishment, with founder portrait slot */}
      <section className="border-t border-mist bg-background">
        <div className="page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <figure>
            {/* Founder portrait slot: stock placeholder for now, replace src with the founder photo when supplied */}
            <div className="relative aspect-[4/3] overflow-hidden bg-taupe lg:aspect-[3/4]">
              <Image
                src="/images/about/founder-portrait.jpg"
                alt="Smiling woman chemist in a white lab coat"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Founder, KOV Formulation Laboratory
            </figcaption>
          </figure>

          <div>
            <h2 className="max-w-[22ch] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
              Inspiration Behind our Establishment
            </h2>
            <div className="mt-6 max-w-[62ch] space-y-5 text-muted-foreground">
              <p>
                The founder of KOV Formulation Lab came up with the idea for
                the company after suffering from severe skin conditions and
                breakouts that left her skin feeling vulnerable and unsightly.
                She also discovered that every young adult in the community
                wanted to feel good about their skin and wanted products that
                were safe, effective, and reasonably priced.
              </p>
              <p>
                In her career as a chemist, she recognized the lack of
                resources in her community, where people were making their own
                personal care and cosmetic products at home without strict,
                clean manufacturing procedures, tools, or a scientific
                approach to grow the business. This experience inspired and
                prepared her to take this new venture into entrepreneurship,
                following her extensive experience working in the
                pharmaceutical and cosmetic industries.
              </p>
              <p>
                The founding of KOV Formulation Lab is a symbol of dedication,
                self-determination, and ongoing development. Any creator of
                cosmetic formulas who wishes to produce their own beauty
                product can build and manage a brand that is distinct,
                self-assured, and appeals to their target consumers. She
                strongly believes that with access to cutting edge
                manufacturing capabilities, the right understanding of
                formulation, product development knowledge, and regulatory
                guidelines, these small-scale formulators, DIY-formulators,
                and ardent skincare enthusiasts will surely be able to turn
                their ideas into successful businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, What we do */}
      <section className="on-dark border-y border-panel bg-ink text-sand">
        <div className="page py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
                Our Vision
              </h2>
              <p className="mt-5 max-w-[52ch] text-grey">
                To be the best research and development hub in West Africa and
                beyond, focusing on empowerment and brand ownership.
              </p>
            </div>
            <div>
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
                Our Mission
              </h2>
              <p className="mt-5 max-w-[52ch] text-grey">
                KOV Formulation Laboratory is dedicated to empowering the next
                generation of research scientists and beauty entrepreneurs to
                build strong brand identities, refine their concepts, and
                create sustainable, high-performance skincare products.
              </p>
            </div>
          </div>

          <div className="mt-14 border-t border-panel pt-10">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
              What we do
            </h2>
            <p className="mt-5 max-w-[68ch] text-grey">
              We assist beauty brands and passionate research professionals in
              designing, formulating, and manufacturing sustainable beauty
              products tailored to your consumer’s needs, adhering to
              industry-leading quality standards to provide efficient and
              effective products and services.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-background">
        <div className="page grid gap-10 py-16 md:grid-cols-[.8fr_1.2fr] md:gap-16 md:py-24">
          <div>
            <h2 className="max-w-[16ch] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
              Our Team
            </h2>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-taupe">
              <Image
                src="/images/about/pharmacist-in-aisle.jpg"
                alt="Woman chemist in a white lab coat standing in a pharmacy"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="max-w-[62ch] space-y-5 text-muted-foreground">
            <p>
              At KOV Formulation Laboratory, our team is a collective of
              highly skilled and dedicated professionals with a passion for
              innovation in the skincare, haircare, body, and bath product
              industries. We bring a wealth of expertise to the table,
              specializing in diverse areas such as baby care formulations,
              over-the-counter (OTC) preparations, and advanced quality
              control and assurance processes.
            </p>
            <p>
              What sets us apart is our ability to seamlessly integrate
              cutting-edge technologies with the finest, most effective
              ingredients available in the market. From crafting gentle yet
              effective baby care products to creating robust formulations for
              specialized skincare needs, our team takes pride in delivering
              results that exceed expectations.
            </p>
            <p>
              Every step of our process is backed by meticulous attention to
              detail and an unwavering commitment to quality. Whether it’s the
              development of unique product formulations, the refinement of
              existing ones, or ensuring compliance with industry regulations,
              our team is equipped to handle it all with professionalism and
              care.
            </p>
            <p>
              Driven by a shared goal to help our clients succeed, we don’t
              just create products; we help bring your vision to life. Our
              collaborative and customer-centric approach ensures that every
              formulation we develop is not only innovative but also tailored
              to your brand’s identity and goals. With us, you’re not just
              getting a service, you’re gaining a dedicated partner invested
              in your success.
            </p>
          </div>
        </div>
      </section>

      {/* Inside the lab */}
      <section className="border-t border-mist bg-background">
        <div className="page py-16 md:py-24">
          <h2 className="max-w-[18ch] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
            Inside the lab
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {panels.map((panel) => (
              <figure key={panel.caption}>
                <div className="relative aspect-4/3 overflow-hidden border border-mist bg-taupe">
                  <Image
                    src={panel.src}
                    alt={panel.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  {panel.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring us the brief."
        text="Tell us the product, the market, and the price point. We will come back with what it takes to formulate, test, and produce it."
        buttonLabel="Request a formulation"
      />
    </>
  );
}
