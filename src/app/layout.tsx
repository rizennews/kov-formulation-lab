import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Providers from "@/components/providers";
import MobileBottomNav from "@/components/mobile-bottom-nav";

const NewsletterPopup = dynamic(() => import("@/components/newsletter-popup"));
const ScrollToTop = dynamic(() => import("@/components/scroll-to-top"));

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const siteUrl = "https://kovformulationlab.com";
const siteName = "KOV Formulation Laboratory";
const siteDescription =
  "KOV Formulation Laboratory develops bespoke skincare formulas, runs contract and private-label manufacturing from 50 units, and makes retail skincare products in Tema, Ghana.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#472000",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Skincare formulation & manufacturing in Tema, Ghana`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteUrl,
    siteName,
    title: `${siteName} | Skincare formulation & manufacturing in Tema, Ghana`,
    description: siteDescription,
    images: [
      {
        url: "/images/lab/lab-13.jpg",
        width: 1200,
        height: 630,
        alt: "KOV Formulation Laboratory skincare products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Skincare formulation & manufacturing in Tema, Ghana`,
    description: siteDescription,
    images: ["/images/lab/lab-13.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "beauty",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteName,
  url: siteUrl,
  image: `${siteUrl}/images/lab/lab-13.jpg`,
  description: siteDescription,
  telephone: "+233530533228",
  email: "info@kovformulationlab.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "GT-293-9150, Numawose Road",
    addressLocality: "Tema",
    addressCountry: "GH",
  },
  areaServed: "Ghana",
  sameAs: [
    "https://www.instagram.com/kovformulationlab/",
    "https://www.linkedin.com/company/kov-formulation-laboratory/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${display.variable} ${sans.variable} flex min-h-screen flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <NewsletterPopup />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
