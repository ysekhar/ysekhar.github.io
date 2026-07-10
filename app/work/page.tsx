import type { Metadata } from "next";

import { WorkPageContent } from "@/components/work/work-page-content";
import { buildWorkPageJsonLd } from "@/lib/json-ld";
import { SITE_ENTITY_SHORT_TAGLINE } from "@/lib/site-positioning";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Advisory areas, focus layers, and domain expertise — open silicon engineering, EDA strategy, and secure systems.",
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: "Work — Yogish Sekhar",
    description: SITE_ENTITY_SHORT_TAGLINE,
    url: `${SITE_URL}/work`,
  },
};

export default function WorkPage() {
  const jsonLd = buildWorkPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header className="space-y-4 border-b border-border pb-8">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Work
          </h1>
          <p className="max-w-3xl text-lg text-foreground">
            How I help teams ship silicon on open infrastructure — from
            testbench methodology to coverage tooling and the analytics that
            turn evidence into a ship decision.
          </p>
        </header>

        <WorkPageContent />
      </main>
    </>
  );
}
