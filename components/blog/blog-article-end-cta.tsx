import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BOOK_CALENDAR_HREF, SOCIAL } from "@/lib/content";

export function BlogArticleEndCta() {
  return (
    <section
      id="article-end-cta"
      className="mt-14 rounded-xl bg-card px-6 py-12 text-center text-card-foreground sm:px-10 sm:py-16 dark:bg-accent dark:text-accent-foreground"
      aria-labelledby="article-end-cta-heading"
    >
      <h2
        id="article-end-cta-heading"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Work together?
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base dark:text-accent-foreground/80">
        Advisory on open silicon, verification strategy, or engineering
        leadership — explore how I can help, connect on LinkedIn, or book a
        call.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/work">Advisory areas</Link>
        </Button>
        <Button asChild variant="outline">
          <a href={SOCIAL.linkedin} rel="noopener noreferrer" target="_blank">
            LinkedIn
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={BOOK_CALENDAR_HREF} rel="noopener noreferrer" target="_blank">
            Schedule a call
          </a>
        </Button>
      </div>
    </section>
  );
}
