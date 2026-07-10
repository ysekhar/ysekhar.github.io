import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BOOK_CALENDAR_HREF, SOCIAL } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { siteFooterLinkClassName, siteProseInlineLinkClassName } from "@/lib/site-ui";

export const metadata: Metadata = {
  title: "Site Map — Yogish Sekhar",
  description:
    "All pages and key links on the Yogish Sekhar website in one place.",
  alternates: { canonical: `${SITE_URL}/site-map` },
};

type Entry = {
  label: string;
  href: string;
  external?: boolean;
};

type Group = {
  title: string;
  entries: Entry[];
};

const GROUPS: Group[] = [
  {
    title: "Pages",
    entries: [
      { label: "Writings index", href: "/writings" },
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "RSS feed", href: "/feed.xml" },
    ],
  },
  {
    title: "Home sections",
    entries: [
      { label: "Thesis", href: "/#thesis" },
      { label: "Work", href: "/work" },
      { label: "Selected results", href: "/#results" },
      { label: "Writings", href: "/writings" },
    ],
  },
  {
    title: "Connect",
    entries: [
      { label: "Schedule a call", href: BOOK_CALENDAR_HREF, external: true },
      { label: "LinkedIn", href: SOCIAL.linkedin, external: true },
      { label: "GitHub", href: SOCIAL.github, external: true },
      { label: "Medium", href: SOCIAL.medium, external: true },
    ],
  },
  {
    title: "Legal & AI",
    entries: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "AI site summary (llms.txt)", href: "/llms.txt", external: true },
    ],
  },
];

export default function SiteMapPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/">
            <ChevronLeft className="size-4" />
            Back to home
          </Link>
        </Button>
      </div>
      <header className="space-y-3 border-b border-border pb-6">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Site Map
        </h1>
        <p className="text-base text-muted-foreground">
          All pages and key links on the{" "}
          <a className={siteProseInlineLinkClassName} href={SITE_URL}>
            Yogish Sekhar
          </a>{" "}
          website, in one place.
        </p>
      </header>
      <div className="mt-8 space-y-10">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {group.entries.map((entry) => (
                <li key={entry.href}>
                  {entry.external ? (
                    <a
                      className={siteFooterLinkClassName}
                      href={entry.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {entry.label}
                    </a>
                  ) : (
                    <Link className={siteFooterLinkClassName} href={entry.href}>
                      {entry.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
