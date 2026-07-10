import Link from "next/link";

import { BlogArchiveRow } from "@/components/blog/blog-archive-row";
import { Button } from "@/components/ui/button";
import type { BlogArchiveItem } from "@/lib/blog-archive";
import { WRITINGS_PATH } from "@/lib/site";

type BlogRelatedArticlesProps = {
  posts: BlogArchiveItem[];
};

export function BlogRelatedArticles({ posts }: BlogRelatedArticlesProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-12" aria-labelledby="blog-related-articles-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="blog-related-articles-heading"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          More writings
        </h2>
        <Button variant="ghost" size="sm" className="h-9 shrink-0" asChild>
          <Link href={`${WRITINGS_PATH}?category=article`}>View archive</Link>
        </Button>
      </div>

      <div className="mt-4 flex min-w-0 flex-col overflow-hidden rounded-b-xl bg-card px-5 pb-5 pt-4 sm:min-h-[120px] sm:rounded-none sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-2 sm:dark:bg-transparent">
        {posts.map((item) => (
          <BlogArchiveRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
