import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PageCta = {
  title: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

function CtaButton({
  href,
  label,
  variant,
}: {
  href: string;
  label: string;
  variant?: "default" | "outline";
}) {
  if (isExternalHref(href)) {
    return (
      <Button asChild variant={variant}>
        <a href={href} rel="noopener noreferrer" target="_blank">
          {label}
        </a>
      </Button>
    );
  }

  return (
    <Button asChild variant={variant}>
      <Link href={href}>{label}</Link>
    </Button>
  );
}

export function PageCtaBlock({
  cta,
  className,
}: {
  cta: PageCta;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-linear-to-br from-muted/60 via-muted/40 to-background p-8 text-center md:p-12",
        className,
      )}
    >
      <h3 className="mx-auto mb-4 max-w-2xl text-balance text-2xl font-semibold tracking-tight md:text-3xl">
        {cta.title}
      </h3>
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
        {cta.body}
      </p>
      <div className="home-cta-row mt-6 justify-center">
        <CtaButton href={cta.primaryHref} label={cta.primaryLabel} />
        <CtaButton
          href={cta.secondaryHref}
          label={cta.secondaryLabel}
          variant="outline"
        />
      </div>
    </div>
  );
}
