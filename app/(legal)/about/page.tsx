import type { Metadata } from "next";

import { AboutPageContent } from "@/components/about/about-page-content";
import { Button } from "@/components/ui/button";
import {
  ABOUT_ENTITY_SUMMARY,
  ABOUT_HERO_SUPPORTING,
  ABOUT_INTRO,
  BOOK_CALENDAR_HREF,
  HOME_CREDENTIALS_STRIP,
  SOCIAL,
} from "@/lib/content";
import { buildAboutPageJsonLd } from "@/lib/json-ld";
import {
  POSITIONING_EYEBROW,
  POSITIONING_HERO_LINE,
} from "@/lib/site-positioning";
import { SITE_URL } from "@/lib/site";

const ABOUT_DESCRIPTION =
  "Background and credentials for Yogish Sekhar — 20+ years in silicon engineering and EDA, Chicago Booth MBA, Verilator & Pavona contributor. Advisory on open verification and EDA strategy.";

export const metadata: Metadata = {
  title: "About Yogish Sekhar — Semiconductor Engineering Executive",
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Yogish Sekhar — Semiconductor Engineering Executive",
    description: ABOUT_DESCRIPTION,
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  const jsonLd = buildAboutPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header className="space-y-4 border-b border-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {POSITIONING_EYEBROW}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            About Yogish Sekhar
          </h1>
          <p className="max-w-3xl text-lg text-foreground">{POSITIONING_HERO_LINE}</p>
          <p className="max-w-3xl text-base text-muted-foreground">{ABOUT_INTRO}</p>
          <p
            id="about-entity-summary"
            className="sr-only"
          >
            {ABOUT_ENTITY_SUMMARY}
          </p>
          <p
            aria-hidden="true"
            className="max-w-3xl text-base text-muted-foreground"
          >
            {ABOUT_HERO_SUPPORTING}
          </p>
          <p className="home-credentials-strip max-w-3xl">
            {HOME_CREDENTIALS_STRIP.join(" · ")}
          </p>
          <div className="home-cta-row pt-2">
            <Button asChild>
              <a
                href={BOOK_CALENDAR_HREF}
                rel="noopener noreferrer"
                target="_blank"
              >
                Schedule a call
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={SOCIAL.linkedin} rel="noopener noreferrer" target="_blank">
                LinkedIn
              </a>
            </Button>
          </div>
        </header>

        <AboutPageContent />
      </main>
    </>
  );
}
