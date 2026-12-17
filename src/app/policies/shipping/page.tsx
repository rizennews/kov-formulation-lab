import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping Policy", description: "KOV Formulation Laboratory shipping policy." };

export default function ShippingPolicyPage() {
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Policies</p>
      <h1 className="mt-3 font-display text-4xl">Shipping policy</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>Orders are confirmed by the KOV Formulation Laboratory team after checkout. Delivery timelines begin after confirmation.</p>
        <p><span className="font-medium text-foreground">Accra / Tema:</span> typically 1-3 working days after confirmation.</p>
        <p><span className="font-medium text-foreground">Other Ghana regions:</span> typically 2-5 working days after confirmation, depending on location and courier availability.</p>
        <p><span className="font-medium text-foreground">Pickup:</span> pickup in Tema can be arranged after confirmation.</p>
        <p><span className="font-medium text-foreground">Shipping fees:</span> shown at checkout (demo frontend). Final delivery fees may be confirmed by the team for special locations or bulk orders.</p>
        <p>For wholesale, pharmacy, or stockist deliveries, please contact us for a delivery quote and timeline.</p>
      </div>
    </div></section>
  );
}
