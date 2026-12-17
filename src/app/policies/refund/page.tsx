import type { Metadata } from "next";

export const metadata: Metadata = { title: "Refund Policy", description: "KOV Formulation Laboratory refund policy." };

export default function RefundPolicyPage() {
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Policies</p>
      <h1 className="mt-3 font-display text-4xl">Refund policy</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>Refunds are handled after we review the issue and confirm eligibility.</p>
        <p><span className="font-medium text-foreground">Eligible cases:</span> damaged items, incorrect items, or confirmed unavailable items after payment/confirmation.</p>
        <p><span className="font-medium text-foreground">Non-refundable cases:</span> opened/used products, change of mind after delivery, or issues reported outside the stated window without prior agreement.</p>
        <p><span className="font-medium text-foreground">Processing:</span> approved refunds are processed through the original payment method or an agreed alternative. Timing depends on the payment provider.</p>
        <p>To request a refund, contact info@kovformulationlab.com with your order ID and details.</p>
      </div>
    </div></section>
  );
}
