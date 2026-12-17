import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy", description: "KOV Formulation Laboratory privacy policy." };

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Policies</p>
      <h1 className="mt-3 font-display text-4xl">Privacy policy</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>We collect information you provide when placing orders, creating an account, contacting us, or subscribing to updates (such as name, email, phone, and delivery address).</p>
        <p>We use this information to process orders, respond to enquiries, provide customer support, and send updates you requested.</p>
        <p>We do not sell your personal information. Service providers used for hosting, payments, or communications may process data only as needed to provide their services.</p>
        <p>You can request access, correction, or deletion of your personal information by contacting info@kovformulationlab.com.</p>
      </div>
    </div></section>
  );
}
