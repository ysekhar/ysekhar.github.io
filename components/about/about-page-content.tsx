import Link from "next/link";

import { AboutSection } from "@/components/about/about-section";
import { PageCtaBlock } from "@/components/site/page-cta-block";
import {
  ABOUT_BUILDER_CARDS,
  ABOUT_CAREER_TIMELINE,
  ABOUT_CREDENTIALS,
  ABOUT_CREDENTIALS_SUMMARY,
  ABOUT_EMPLOYERS,
  ABOUT_EXPLORE_LINKS,
  ABOUT_FAQ,
  ABOUT_INTEREST_GROUPS,
  ABOUT_MBA_LENS,
  ABOUT_PAGE_CTA,
  LEADERSHIP_RESULTS,
  SOCIAL,
} from "@/lib/content";

export function AboutPageContent() {
  return (
    <div className="mt-12 space-y-12">
      <AboutSection kicker="Credentials" title="What are Yogish Sekhar's credentials?">
        <div className="home-pill-row mt-0!" aria-label="Credentials">
          {ABOUT_CREDENTIALS.map((stat) => (
            <span key={stat} className="home-pill">
              {stat}
            </span>
          ))}
        </div>
        <p className="home-prose mt-6 max-w-3xl">{ABOUT_CREDENTIALS_SUMMARY}</p>
      </AboutSection>

      <AboutSection
        kicker="Career arc"
        title="Twenty years from silicon benches to open infrastructure."
      >
        <ol className="mt-6 space-y-0" aria-label="Career milestones">
          {ABOUT_CAREER_TIMELINE.map((item, index) => (
            <li
              key={item.era}
              className={
                index === 0
                  ? "border-l border-border pl-6"
                  : "mt-4 border-l border-border pl-6"
              }
            >
              <article className="home-card home-card-compact">
                <h3 className="home-kicker mb-2 normal-case tracking-normal text-foreground">
                  {item.era}
                </h3>
                <p className="home-prose m-0">{item.detail}</p>
              </article>
            </li>
          ))}
        </ol>
      </AboutSection>

      <AboutSection
        kicker="Background"
        title="What is Yogish Sekhar's professional background?"
      >
        <div className="home-split mt-6">
          <div>
            <p className="home-lead text-base md:text-lg">
              {ABOUT_MBA_LENS}
            </p>
            <h3 className="home-h3 home-mt-section text-xl md:text-2xl">
              Where has he worked?
            </h3>
            <p className="home-prose">
              {ABOUT_EMPLOYERS.join(" · ")}.
            </p>
          </div>
          <div className="home-prose">
            <p>
              More than twenty years in semiconductor engineering across silicon
              engineering, infrastructure, EDA, and secure silicon systems —
              from bench-level verification to director-level leadership and
              open-source contribution.
            </p>
            <p>
              That combination shapes how I think about open silicon
              infrastructure: not just as an engineering problem, but as an
              ecosystem and economic transition.{" "}
              <Link href="/writings/silicon-engineering-inevitability-open-source">
                Read the full thesis →
              </Link>
            </p>
          </div>
        </div>
      </AboutSection>

      <section className="home-section-band border-t border-border pt-12">
        <div>
          <div className="home-kicker">Selected results</div>
          <h2 className="home-h2 text-3xl md:text-4xl">
            What results has he delivered?
          </h2>
          <div className="home-stats-strip mt-6">
            {LEADERSHIP_RESULTS.map((result) => (
              <article key={result.highlight} className="home-stat">
                <p className="home-stat-highlight">{result.highlight}</p>
                <p className="home-stat-detail">{result.rest}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutSection
        kicker="Open-source builder"
        title="What open-source projects does Yogish Sekhar contribute to?"
      >
        <p className="home-lead mt-0 text-base md:text-lg">
          I ship in the open — production infrastructure in Verilator and
          secure-silicon methodology in Pavona and zeroRISC-aligned work. Full
          proof and documentation live on the Work page.
        </p>
        <div className="home-grid home-grid-two mt-6">
          {ABOUT_BUILDER_CARDS.map((card) => (
            <article key={card.title} className="home-card">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <p className="home-note-muted">
                <Link href={card.href}>{card.cta} →</Link>
              </p>
            </article>
          ))}
        </div>
        <p className="home-note-muted home-mt-section">
          <a href={SOCIAL.github} rel="noopener noreferrer" target="_blank">
            GitHub profile →
          </a>
        </p>
      </AboutSection>

      <AboutSection
        kicker="Strategic interest areas"
        title="What does Yogish Sekhar work on now?"
      >
        <p className="home-prose max-w-3xl">
          Full advisory scope, focus layers, and shipped proof on the{" "}
          <Link href="/work">Work page</Link>.
        </p>
        <div className="mt-6 space-y-6">
          {ABOUT_INTEREST_GROUPS.map((group) => (
            <div key={group.label}>
              <h3 className="home-h3 text-lg md:text-xl">{group.label}</h3>
              <div className="home-pill-row mt-3">
                {group.items.map((item) => (
                  <span key={item} className="home-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AboutSection>

      <AboutSection kicker="FAQ" title="Frequently asked questions">
        <dl className="mt-6 space-y-8">
          {ABOUT_FAQ.map((item) => (
            <div key={item.question}>
              <dt className="text-lg font-semibold tracking-tight text-foreground">
                {item.question}
              </dt>
              <dd className="home-prose mt-2 max-w-3xl">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </AboutSection>

      <AboutSection
        kicker="Go deeper"
        title="Explore work, writing, and the open silicon thesis."
      >
        <p className="home-lead text-base md:text-lg">
          The homepage carries the thesis and latest writings. Work covers
          advisory areas, focus layers, and production open-source proof.
        </p>
        <ul className="home-card-links mt-6">
          {ABOUT_EXPLORE_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label} →</Link>
            </li>
          ))}
        </ul>
      </AboutSection>

      <PageCtaBlock cta={ABOUT_PAGE_CTA} className="mt-12" />
    </div>
  );
}
