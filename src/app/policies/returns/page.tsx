import type { Metadata } from "next";

export const metadata: Metadata = { title: "Returns Policy", description: "KOV Formulation Laboratory returns policy." };

export default function ReturnsPolicyPage() {
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Policies</p>
      <h1 className="mt-3 font-display text-4xl">Returns policy</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>For hygiene and safety reasons, opened or used personal care products cannot be returned.</p>
        <p><span className="font-medium text-foreground">Damaged or incorrect items:</span> please contact us within 48 hours of delivery with your order ID and clear photos. We will arrange a replacement or appropriate resolution.</p>
        <p><span className="font-medium text-foreground">Eligibility:</span> items must be unused, unopened, and in original packaging where applicable.</p>
        <p><span className="font-medium text-foreground">How to request a return:</span> email info@kovformulationlab.com with your order ID, reason, and photos (if applicable).</p>
      </div>
    </div></section>
  );
}
