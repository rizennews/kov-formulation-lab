import type { Metadata } from "next";
import { CtaBand, PageHeader } from "@/components/bands";
import { testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What founders, pharmacies, and stockists say about working with KOV Formulation Laboratory.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        breadcrumb
        title="What clients say"
        lead="Founders, pharmacies, and stockists on what it is like to work with the lab."
      />

      <section className="bg-background">
        <div className="page py-14 md:py-20">
          <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3">
            {testimonials.map((testimonial, index) => {
              const featured = index === 0;
              const highlight = index === 2;
              const isLast = index === testimonials.length - 1;
              const initials = testimonial.name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("");
              return (
                <figure
                  key={testimonial.name}
                  className={
                    featured
                      ? "on-dark flex flex-col bg-ink p-7 text-sand lg:row-span-2 lg:p-8"
                      : highlight
                        ? "flex flex-col bg-caramel p-7 text-ink lg:row-span-2 lg:p-8"
                        : isLast
                          ? "on-dark flex flex-col bg-ink p-7 text-sand md:col-span-2 lg:col-span-3 lg:p-8"
                          : "flex flex-col border border-mist bg-card p-6"
                  }
                >
                  <blockquote
                    className={
                      featured || isLast
                        ? "flex-1 font-display text-[1.55rem] leading-[1.35]"
                        : highlight
                          ? "flex-1 font-display text-[1.35rem] leading-[1.4]"
                          : "flex-1 text-[0.98rem] leading-relaxed text-foreground/90"
                    }
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-10 flex items-end justify-between gap-4">
                    <span>
                      <span className="block text-sm font-semibold">
                        {testimonial.name}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          featured || isLast
                            ? "text-grey"
                            : highlight
                              ? "text-ink/70"
                              : "text-muted-foreground"
                        }`}
                      >
                        {testimonial.role}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        featured || isLast
                          ? "bg-caramel text-ink"
                          : highlight
                            ? "bg-ink text-caramel"
                            : "bg-taupe text-ink"
                      }`}
                    >
                      {initials}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your batch could be next."
        text="Tell us what you make, or what you want to make, and we will walk you through formulation, testing, and production."
        buttonLabel="Talk to the lab"
      />
    </>
  );
}
