import Link from "next/link";

import { AiProviderSummaryLinks } from "@/components/ai-provider-summary-links";
import { FooterSocialLinks } from "@/components/home/footer-social-links";
import { BOOK_CALENDAR_HREF, SOCIAL } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Thesis", href: "/#thesis" },
      { label: "Work", href: "/work" },
      { label: "Writings", href: "/writings" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Schedule a call", href: BOOK_CALENDAR_HREF, external: true },
      { label: "LinkedIn", href: SOCIAL.linkedin, external: true },
      { label: "GitHub", href: SOCIAL.github, external: true },
      { label: "Verilator", href: SOCIAL.verilator, external: true },
      { label: "Pavona", href: SOCIAL.pavona, external: true },
    ],
  },
  {
    title: "Legal & feeds",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Site map", href: "/site-map" },
      { label: "RSS feed", href: "/feed.xml" },
    ],
  },
] as const;

const COPYRIGHT_YEAR = new Date().getFullYear();

export function HomeFooter() {
  return (
    <footer id="links" className="home-footer">
      <div className="home-wrap">
        <div className="home-footer-grid">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="home-footer-group">
              <p className="home-footer-group-title">{group.title}</p>
              <ul className="home-footer-group-links">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex w-full flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-left">
          <div className="flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-start">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground sm:justify-start">
              <a
                href="/llms.txt"
                className="transition-colors hover:text-foreground"
                title="Official short AI site summary (llms.txt)"
              >
                AI site summary
              </a>
              <span aria-hidden="true" className="text-muted-foreground/80">
                ·
              </span>
              <a
                href="/llms-full.txt"
                className="transition-colors hover:text-foreground"
                title="Official full AI corpus (llms-full.txt)"
              >
                AI full corpus
              </a>
            </span>
            <AiProviderSummaryLinks className="justify-center sm:justify-start" />
          </div>
          <FooterSocialLinks />
        </div>
        <div className="home-footer-bar mt-4 flex w-full flex-col items-center gap-3 text-center sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-left">
          <p className="home-footer-copyright m-0 text-sm text-muted-foreground">
            Copyright © {COPYRIGHT_YEAR} {SITE_NAME}. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="home-footer-legal flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground sm:justify-end"
          >
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Use
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/site-map" className="hover:text-foreground">
              Site Map
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
