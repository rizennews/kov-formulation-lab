import Image from "next/image";
import Link from "next/link";
import { contact, nav } from "@/data/site";
import NewsletterForm from "./newsletter-form";
import PaymentLogos from "@/components/payment-logos";

export default function Footer() {
  return (
    <footer className="on-dark border-t border-panel bg-ink text-sand">
      <div className="page grid gap-10 border-b border-panel py-14 md:grid-cols-2 md:items-end">
        <div>
          <h2 className="font-display text-[clamp(1.2rem,3.6vw,1.6rem)] leading-[1.15] text-balance">
            Formulation notes, new drops, stockist news.
          </h2>
          <p className="mt-3 max-w-[46ch] text-sm text-grey">
            A short letter from the lab, what we are working on, what is back in
            stock, and what we have learned this month.
          </p>
        </div>
        <NewsletterForm />
      </div>

      <div className="page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="KOV Formulation Laboratory, home">
            <Image
              src="/images/brand/kov-logo-small.png"
              alt="KOV Formulation Laboratory"
              width={150}
              height={63}
              className="h-auto w-[132px]"
            />
          </Link>
          <p className="mt-3 max-w-[32ch] text-sm text-grey">
            Beauty, cosmetic and personal care laboratory in Tema, Ghana.
            Bespoke formulation, contract manufacturing, and retail skincare.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline decoration-taupe underline-offset-4 hover:decoration-sand"
            >
              {contact.instagramHandle}
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline decoration-taupe underline-offset-4 hover:decoration-sand"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-[11px] font-semibold tracking-[0.16em] text-grey uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-grey transition-colors hover:text-sand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.16em] text-grey uppercase">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-grey">
            <li>Formulation &amp; process transfer</li>
            <li>Contract &amp; private-label manufacturing</li>
            <li>Specialty skincare retail</li>
            <li className="pt-1">
              <Link
                href="/services"
                className="text-sand underline decoration-taupe underline-offset-4"
              >
                Service details
              </Link>
            </li>
          </ul>
        </div>

        <address className="not-italic">
          <h2 className="text-[11px] font-semibold tracking-[0.16em] text-grey uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-grey">
            <li>
              {contact.addressLine1}
              {contact.addressLine2 ? (
                <>
                  <br />
                  {contact.addressLine2}
                </>
              ) : null}
            </li>
            <li>
              <a
                href={contact.phonePrimaryHref}
                className="transition-colors hover:text-sand"
              >
                {contact.phonePrimary}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="transition-colors hover:text-sand"
              >
                {contact.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-panel">
        <div className="page flex flex-col gap-4 py-6 text-xs text-grey">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/track-order" className="hover:text-sand">Track order</Link>
            <Link href="/cart" className="hover:text-sand">Cart</Link>
            <Link href="/compare" className="hover:text-sand">Compare</Link>
            <Link href="/policies/shipping" className="hover:text-sand">Shipping</Link>
            <Link href="/policies/returns" className="hover:text-sand">Returns</Link>
            <Link href="/policies/refund" className="hover:text-sand">Refunds</Link>
            <Link href="/policies/privacy" className="hover:text-sand">Privacy</Link>
            <Link href="/policies/terms" className="hover:text-sand">Terms</Link>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 KOV Formulation Laboratory. Tema, Ghana.</p>
            <PaymentLogos />
          </div>
        </div>
      </div>
    </footer>
  );
}
