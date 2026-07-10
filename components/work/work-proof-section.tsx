import Link from "next/link";

import { WorkSection } from "@/components/work/work-section";
import {
  HOME_PAVONA_SUMMARY,
  HOME_VERILATOR_SUMMARY,
  PAVONA_RESOURCES,
  PROOF_ITEMS,
  SOCIAL,
  VERILATOR_PRS_HREF,
} from "@/lib/content";

export function WorkProofSection() {
  return (
    <WorkSection
      id="proof"
      kicker="What's in production"
      title="What's shipped, and where it lives."
    >
      <p className="home-lead text-base md:text-lg">
        Production infrastructure in Verilator and Pavona — merged, in use, and
        credited in changelogs today.
      </p>

      <div className="home-grid home-grid-two">
        <article className="home-card">
          <h3>Verilator</h3>
          <p>{HOME_VERILATOR_SUMMARY}</p>
          <p className="home-note-muted">
            <a
              href={VERILATOR_PRS_HREF}
              rel="noopener noreferrer"
              target="_blank"
            >
              See all pull requests →
            </a>
          </p>
        </article>
        <article className="home-card">
          <h3>Pavona</h3>
          <p>{HOME_PAVONA_SUMMARY}</p>
          <ul className="home-card-links">
            {PAVONA_RESOURCES.map((resource) => (
              <li key={resource.href}>
                {resource.external ? (
                  <a
                    href={resource.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {resource.label} →
                  </a>
                ) : (
                  <Link href={resource.href}>{resource.label} →</Link>
                )}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div
        className="home-grid home-grid-two home-mt-block"
        aria-label="Verilator coverage work, by quality"
      >
        {PROOF_ITEMS.map((item) => (
          <article key={item.tag} className="home-card home-card-compact">
            <h3 className="home-tile-name">{item.tag}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <p className="home-note-subtle">
        All credited in Verilator&apos;s changelog. Verify with{" "}
        <code>git log --author=&quot;ysekhar&quot;</code> on{" "}
        <a href={SOCIAL.verilator}>verilator/verilator</a>.
      </p>
    </WorkSection>
  );
}
