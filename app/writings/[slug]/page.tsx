import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";

import { BlogArticleEndCta } from "@/components/blog/blog-article-end-cta";
import { BlogCategoryBadge } from "@/components/blog/blog-category-badge";
import { BlogCoverImageView } from "@/components/blog/blog-cover-image";
import { BlogMarkdown } from "@/components/blog/blog-markdown";
import { BlogRelatedArticles } from "@/components/blog/blog-related-articles";
import { Button } from "@/components/ui/button";
import { getBlogPostMarkdown } from "@/lib/blog-content";
import {
  formatBlogArchiveDate,
  getRelatedBlogPosts,
} from "@/lib/blog-archive";
import {
  getBlogPostBySlug,
  getBlogPostSlugs,
  getBlogContentTypeLabel,
} from "@/lib/blog-posts";
import { getWritingCanonicalUrl, SITE_URL, WRITINGS_PATH } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Writing not found" };
  }

  const canonical = getWritingCanonicalUrl(post.slug);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: `${post.title} — Yogish Sekhar`,
      description: post.excerpt,
      url: canonical,
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: post.coverImage.src,
          alt: post.coverImage.alt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const markdown = getBlogPostMarkdown(post.slug);
  const bodyMarkdown =
    markdown?.replace(
      new RegExp(`^#\\s+${post.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n+`),
      "",
    ) ?? null;
  const dateLabel = formatBlogArchiveDate(post.publishedAt);
  const relatedPosts = getRelatedBlogPosts(post.slug, post.contentType);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: `${SITE_URL}${post.coverImage.src}`,
    author: {
      "@type": "Person",
      name: "Yogish Sekhar",
      url: SITE_URL,
    },
    url: getWritingCanonicalUrl(post.slug),
    mainEntityOfPage: getWritingCanonicalUrl(post.slug),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <div className="mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href={WRITINGS_PATH}>
              <ChevronLeft className="size-4" aria-hidden />
              Back to writings
            </Link>
          </Button>
        </div>

        <article>
          <header className="space-y-4 border-b border-border pb-8">
            <BlogCategoryBadge label={getBlogContentTypeLabel(post.contentType)} />
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            {dateLabel ? (
              <time
                dateTime={post.publishedAt}
                className="block text-sm text-muted-foreground"
              >
                {dateLabel}
              </time>
            ) : null}
            <p className="text-base text-muted-foreground">{post.excerpt}</p>
          </header>

          <BlogCoverImageView
            cover={post.coverImage}
            variant="hero"
            showAttribution
            priority
            className="mt-8"
          />

          {bodyMarkdown ? (
            <div className="mt-10">
              <BlogMarkdown markdown={bodyMarkdown} />
            </div>
          ) : (
            <p className="mt-10 text-muted-foreground">
              Full article content is being prepared for this page.
            </p>
          )}

          <footer className="mt-12 rounded-2xl border border-border bg-muted/20 px-6 py-5">
            <p className="text-sm text-muted-foreground">
              Originally published on{" "}
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4"
              >
                {post.sourceLabel}
              </a>
              .
            </p>
          </footer>
        </article>

        <BlogRelatedArticles posts={relatedPosts} />

        <BlogArticleEndCta />
      </main>
    </>
  );
}
