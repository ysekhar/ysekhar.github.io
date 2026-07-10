import type { Metadata } from "next";

import { BlogArchiveFilters } from "@/components/blog/blog-archive-filters";
import { BlogArchivePagination } from "@/components/blog/blog-archive-pagination";
import { BlogArchiveRow } from "@/components/blog/blog-archive-row";
import { BlogRssSection } from "@/components/blog/blog-rss-section";
import { PageCtaBlock } from "@/components/site/page-cta-block";
import {
  filterBlogArchiveItems,
  getBlogPostsForArchive,
  groupBlogArchiveByMonth,
  paginateBlogArchiveItems,
  parseBlogContentTypeFilter,
} from "@/lib/blog-archive";
import { WRITINGS_PAGE_CTA } from "@/lib/content";
import { buildBlogPageJsonLd } from "@/lib/json-ld";
import { SITE_ENTITY_SHORT_TAGLINE } from "@/lib/site-positioning";
import { getWritingsIndexCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writings",
  description:
    "Essays on open silicon engineering economics, EDA market structure, methodology, and secure silicon systems.",
  alternates: { canonical: getWritingsIndexCanonicalUrl() },
  openGraph: {
    title: "Writings — Yogish Sekhar",
    description: SITE_ENTITY_SHORT_TAGLINE,
    url: getWritingsIndexCanonicalUrl(),
  },
};

type BlogPageProps = {
  searchParams: Promise<{
    category?: string;
    year?: string;
    month?: string;
    page?: string;
  }>;
};

function parseBlogFilters(searchParams: {
  category?: string;
  year?: string;
  month?: string;
  page?: string;
}) {
  const category = parseBlogContentTypeFilter(searchParams.category);
  const year = searchParams.year?.trim() || null;
  const month = searchParams.month?.trim() || null;
  const page = Math.max(1, Number.parseInt(searchParams.page ?? "1", 10) || 1);

  return { category, year, month, page };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const { page, ...filters } = parseBlogFilters(params);
  const jsonLd = buildBlogPageJsonLd();
  const allItems = getBlogPostsForArchive();
  const filteredItems = filterBlogArchiveItems(allItems, filters);
  const {
    items,
    page: currentPage,
    totalPages,
  } = paginateBlogArchiveItems(filteredItems, page);
  const postsByMonth = groupBlogArchiveByMonth(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Writings
          </h1>
        </header>

        <div className="mt-8 min-w-0">
          <BlogArchiveFilters filters={filters} />
        </div>

        <div className="mt-12 min-w-0">
          {filteredItems.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">
              No posts match these filters.
            </p>
          ) : null}

          {items.length > 0 ? (
            <>
              <div className="space-y-12">
                {[...postsByMonth.entries()].map(([monthLabel, monthItems]) => (
                  <section
                    key={monthLabel}
                    aria-labelledby={`blog-month-${monthLabel.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <h2
                      id={`blog-month-${monthLabel.replace(/\s+/g, "-").toLowerCase()}`}
                      className="text-2xl font-bold tracking-tight text-foreground"
                    >
                      {monthLabel}
                    </h2>
                    <div className="mt-4 flex min-w-0 flex-1 flex-col overflow-hidden rounded-b-xl bg-card px-5 pb-5 pt-4 sm:min-h-[120px] sm:rounded-none sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-2 sm:dark:bg-transparent">
                      {monthItems.map((item) => (
                        <BlogArchiveRow key={item.id} item={item} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <BlogArchivePagination
                filters={filters}
                page={currentPage}
                totalPages={totalPages}
              />
            </>
          ) : null}
        </div>

        <PageCtaBlock cta={WRITINGS_PAGE_CTA} className="mt-12" />

        <BlogRssSection />
      </main>
    </>
  );
}
