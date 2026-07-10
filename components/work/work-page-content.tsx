import { BlogRssSection } from "@/components/blog/blog-rss-section";
import { PageCtaBlock } from "@/components/site/page-cta-block";
import { WorkProofSection } from "@/components/work/work-proof-section";
import { WorkSection } from "@/components/work/work-section";
import {
  ADVISORY_AREAS,
  FOCUS_LAYERS,
  HOME_CONSULTING_LEAD,
  WORK_AREAS,
  WORK_PAGE_CTA,
} from "@/lib/content";

const FOCUS_LAYERS_LEAD =
  "Most people own one of these layers; most executives own none of them directly. I work across all three: the testbench that generates the data, the tooling that improves it, and the analytics that turn it into a call on whether to ship.";

export function WorkPageContent() {
  return (
    <div className="mt-12 space-y-12">
      <WorkProofSection />

      <WorkSection
        kicker="How the work fits together"
        title="Three layers, one job: generate the evidence, sharpen it, and turn it into a decision."
      >
        <p className="home-lead text-base md:text-lg">{FOCUS_LAYERS_LEAD}</p>
        <div className="home-grid home-grid-three">
          {FOCUS_LAYERS.map((layer) => (
            <article key={layer.title} className="home-card">
              <h3>{layer.title}</h3>
              <p>
                {layer.description} <em>{layer.status}.</em>
              </p>
            </article>
          ))}
        </div>
      </WorkSection>

      <WorkSection
        kicker="What I work on"
        title="Silicon engineering systems, open EDA, secure silicon, and infrastructure economics."
      >
        <div className="home-grid">
          {WORK_AREAS.map((area) => (
            <article key={area.title} className="home-card">
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </WorkSection>

      <WorkSection
        kicker="Where I can help"
        title="The premium becomes a choice, not a tax."
      >
        <p className="home-lead text-base md:text-lg">{HOME_CONSULTING_LEAD}</p>
        <h3 className="home-h3 home-mt-section text-xl md:text-2xl">
          Advisory areas
        </h3>
        <ul className="home-prose max-w-3xl">
          {ADVISORY_AREAS.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </WorkSection>

      <BlogRssSection className="mt-0" />

      <PageCtaBlock cta={WORK_PAGE_CTA} className="mt-12" />
    </div>
  );
}
