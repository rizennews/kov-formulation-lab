import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service", description: "KOV Formulation Laboratory terms of service." };

export default function TermsPage() {
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Policies</p>
      <h1 className="mt-3 font-display text-4xl">Terms of service</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>By using this website and placing an order, you agree to these terms.</p>
        <p><span className="font-medium text-foreground">Products:</span> product descriptions, prices, and availability may change. We may contact you to confirm order details before fulfillment.</p>
        <p><span className="font-medium text-foreground">Orders:</span> an order is accepted when confirmed by KOV Formulation Laboratory. We may refuse or cancel orders where necessary (including stock or pricing errors).</p>
        <p><span className="font-medium text-foreground">Use of products:</span> follow product instructions and patch-test where appropriate. Contact a professional for medical concerns.</p>
        <p><span className="font-medium text-foreground">Contact:</span> info@kovformulationlab.com</p>
      </div>
    </div></section>
  );
}
