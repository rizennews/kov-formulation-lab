import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/bands";
import ContactForm from "@/components/contact-form";
import { contact } from "@/data/site";
import DistributorsMap from "@/components/distributors-map";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to KOV Formulation Laboratory about custom formulation, private-label manufacturing from 50 units, or wholesale skincare orders. Tema, Ghana.",
  alternates: { canonical: "/contact" },
};

const info: [string, React.ReactNode][] = [
  [
    "Laboratory",
    <>
      {contact.addressLine1}
      {contact.addressLine2 ? (
        <>
          <br />
          {contact.addressLine2}
        </>
      ) : null}
    </>,
  ],
  [
    "Phone",
    <>
      <a
        href={contact.phonePrimaryHref}
        className="underline decoration-mist underline-offset-4 transition-colors hover:decoration-caramel"
      >
        {contact.phonePrimary}
      </a>
      <br />
      <a
        href={contact.phoneSecondaryHref}
        className="underline decoration-mist underline-offset-4 transition-colors hover:decoration-caramel"
      >
        {contact.phoneSecondary}
      </a>
    </>,
  ],
  [
    "Email",
    <a
      href={`mailto:${contact.email}`}
      className="underline decoration-mist underline-offset-4 transition-colors hover:decoration-caramel"
    >
      {contact.email}
    </a>,
  ],
  [
    "Instagram",
    <a
      href={contact.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-mist underline-offset-4 transition-colors hover:decoration-caramel"
    >
      {contact.instagramHandle}
    </a>,
  ],
  [
    "LinkedIn",
    <a
      href={contact.linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-mist underline-offset-4 transition-colors hover:decoration-caramel"
    >
      KOV Formulation Laboratory
    </a>,
  ],
  ["Visits", "By appointment"],
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb
        title="Contact"
        lead="Tell us what you want to make, a new formula, a private-label run, a wholesale order, or a question about the retail line."
      />

      <section className="bg-background">
        <div className="page grid gap-12 py-14 md:grid-cols-[1.05fr_.95fr] md:gap-16 md:py-20">
          <div className="min-w-0">
            <ContactForm />
          </div>

          <aside className="self-start">
            <div className="relative overflow-hidden bg-taupe">
              <div className="relative aspect-[4/5] sm:aspect-[5/4] md:aspect-[4/5]">
                <Image
                  src="/images/about/pharmacist-in-pharmacy.jpg"
                  alt="KOV Formulation Laboratory team member in a pharmacy setting"
                  fill
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent px-6 pb-6 pt-20">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-sand/80 uppercase">
                  KOV Formulation Laboratory
                </p>
                <p className="mt-2 font-display text-2xl leading-tight text-sand">
                  Tema, Ghana
                </p>
              </div>
            </div>

            <div className="border border-mist border-t-0 bg-background">
              <div className="border-b border-mist px-6 py-4">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Contact details
                </p>
              </div>
              <dl>
                {info.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-mist px-6 py-4 last:border-b-0 sm:grid-cols-[8.5rem_1fr]"
                  >
                    <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border border-mist bg-background p-6">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Order support</p>
              <p className="mt-3 text-sm text-muted-foreground">Need help with an existing order?</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="/track-order" className="text-link text-sm">Track an order</a>
                <a href="/account/dashboard" className="text-link text-sm">Dashboard / follow-up</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <DistributorsMap />
    </>
  );
}