import Image from "next/image";

const logos = [
  { src: "/images/payments/Visa.svg", alt: "Visa" },
  { src: "/images/payments/MasterCard.svg", alt: "Mastercard" },
  { src: "/images/payments/Amex.svg", alt: "American Express" },
  { src: "/images/payments/ApplePay.svg", alt: "Apple Pay" },
  { src: "/images/payments/GooglePay.svg", alt: "Google Pay" },
  { src: "/images/payments/MTN.svg", alt: "MTN Mobile Money" },
  { src: "/images/payments/Airtel.svg", alt: "Airtel Money" },
  { src: "/images/payments/Tigo.svg", alt: "AirtelTigo Money" },
  { src: "/images/payments/Telecel.png", alt: "Telecel Cash" },
  { src: "/images/payments/JCB.svg", alt: "JCB" },
];

export default function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Accepted payment methods">
      {logos.map((logo) => (
        <span key={logo.alt} className="flex h-7 shrink-0 items-center rounded bg-white px-2 py-1 sm:h-8">
          <Image src={logo.src} alt={logo.alt} width={44} height={24} className="h-4 w-auto object-contain sm:h-5" />
        </span>
      ))}
    </div>
  );
}
