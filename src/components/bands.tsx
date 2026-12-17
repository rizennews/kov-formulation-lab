import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader({
  title,
  lead,
  breadcrumb = false,
}: {
  title: string;
  lead: string;
  breadcrumb?: boolean;
}) {
  return (
    <section className="border-b border-mist bg-background">
      <div className="page py-14 md:py-20">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-olive" />
              </li>
              <li aria-current="page" className="font-semibold text-ink">
                {title}
              </li>
            </ol>
          </nav>
        )}
        <h1 className="max-w-[15ch] text-[clamp(2.6rem,5.5vw,4.25rem)] leading-[1.02]">
          {title}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">{lead}</p>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  buttonLabel,
}: {
  title: string;
  text: string;
  buttonLabel: string;
}) {
  return (
    <section className="bg-caramel text-ink">
      <div className="page grid gap-8 py-14 md:grid-cols-[1.2fr_1fr] md:items-center md:py-18">
        <div>
          <h2 className="text-[clamp(1.2rem,4.4vw,2.15rem)] leading-[1.08] text-balance">
            {title}
          </h2>
          <p className="mt-4 max-w-[50ch] text-ink/90">{text}</p>
        </div>
        <div className="md:justify-self-end">
          <Button
            size="lg"
            className="bg-ink text-sand hover:bg-ink/90"
            asChild
          >
            <Link href="/contact">{buttonLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
