"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type BlogRssSectionProps = {
  className?: string;
};

export function BlogRssSection({ className }: BlogRssSectionProps) {
  const [copied, setCopied] = useState(false);
  const feedUrl = `${SITE_URL.replace(/\/$/, "")}/feed.xml`;

  async function copyFeedUrl() {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      className={cn(
        "mt-12 rounded-xl bg-card px-6 py-12 text-card-foreground sm:mt-16 sm:px-10 sm:py-16 dark:bg-accent dark:text-accent-foreground",
        className,
      )}
      aria-labelledby="rss-heading"
    >
      <h2
        id="rss-heading"
        className="text-2xl font-bold tracking-tight text-foreground dark:text-accent-foreground"
      >
        Stay updated
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base dark:text-accent-foreground/80">
        Add this link to your RSS reader to get new writings and updates
        automatically.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="min-w-0 flex-1 truncate rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground dark:bg-background/10">
          {feedUrl}
        </code>
        <Button type="button" variant="outline" size="sm" onClick={copyFeedUrl}>
          {copied ? "Copied" : "Copy feed URL"}
        </Button>
      </div>
    </section>
  );
}
