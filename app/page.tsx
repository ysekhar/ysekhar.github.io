import Link from "next/link";

import { HomeFooter } from "@/components/home/home-footer";
import { HomeImpactMetrics } from "@/components/home/home-impact-metrics";
import { HomeNav } from "@/components/home/home-nav";
import { HomeWritingCta } from "@/components/home/home-writing-cta";
import { HomeWritingGrid } from "@/components/home/home-writing-grid";
import { SectionReveal } from "@/components/home/section-reveal";
import { Button } from "@/components/ui/button";
import {
  ABOUT_INTRO,
  BOOK_CALENDAR_HREF,
  HOME_CREDENTIALS_STRIP,
  HOME_THESIS_BULLETS,
  HOME_THESIS_READ_MORE_HREF,
  HOME_THESIS_SUMMARY,
} from "@/lib/content";
import { buildHomeJsonLdGraph } from "@/lib/json-ld";
import { POSITIONING_HERO_LINE } from "@/lib/site-positioning";

const personJsonLd = buildHomeJsonLdGraph();

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <HomeNav />

      <header id="top" className="home-hero">
        <div className="home-wrap">
          <h1 className="home-h1">Yogish Sekhar</h1>
          <p className="home-hero-line" id="speakable-hero-line">
            {POSITIONING_HERO_LINE}
          </p>
          <p className="home-hero-copy">{ABOUT_INTRO}</p>
          <p className="home-credentials-strip">
            {HOME_CREDENTIALS_STRIP.join(" · ")}
          </p>
          <div className="home-cta-row">
            <Button asChild size="lg">
              <a
                href={BOOK_CALENDAR_HREF}
                rel="noopener noreferrer"
                target="_blank"
              >
                Schedule a call
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/work">View work</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="home-main">
        <SectionReveal staggerIndex={0}>
          <section id="thesis">
            <div className="home-wrap">
              <div className="home-split">
                <div>
                  <div className="home-kicker">Thesis</div>
                  <h2 className="home-h2">
                    Open silicon is entering its infrastructure phase.
                  </h2>
                </div>
                <div className="home-prose">
                  <p>{HOME_THESIS_SUMMARY}</p>
                  <ul>
                    {HOME_THESIS_BULLETS.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p>
                    <Link href={HOME_THESIS_READ_MORE_HREF}>
                      Read the full thesis →
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </SectionReveal>

        <SectionReveal staggerIndex={1}>
          <section id="results">
            <div className="home-wrap home-results-wrap">
              <h2 className="home-h2">Outcomes at scale.</h2>
              <HomeImpactMetrics />
              <p className="home-note-muted home-mt-section">
                <Link href="/about">Full background →</Link>
                {" · "}
                <Link href="/work">Work →</Link>
              </p>
            </div>
          </section>
        </SectionReveal>

        <SectionReveal staggerIndex={0}>
          <section id="writing" className="home-section-band">
            <div className="home-wrap">
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h3 className="home-h3 mb-0">Featured writings</h3>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/writings">View all</Link>
                  </Button>
                </div>

                <HomeWritingGrid className="mt-0!" />
              </div>
            </div>
          </section>
        </SectionReveal>

        <SectionReveal staggerIndex={0}>
          <section id="writing-cta">
            <div className="home-wrap">
              <HomeWritingCta />
            </div>
          </section>
        </SectionReveal>
      </main>

      <HomeFooter />
    </>
  );
}
