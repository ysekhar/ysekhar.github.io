import {
  getBlogPostsForArchive,
  getBlogPostCanonicalUrl,
} from "@/lib/blog-archive";
import { getBlogPostBySlug } from "@/lib/blog-posts";

export type WritingFeedItem = {
  title: string;
  href: string;
  category: string;
  description: string;
  publishedAt?: string;
};

/** Flat list of hosted blog posts for RSS and discovery. */
export function getWritingFeedItems(): WritingFeedItem[] {
  return getBlogPostsForArchive().map((item) => {
    const post = item.slug ? getBlogPostBySlug(item.slug) : undefined;

    return {
      title: item.title,
      href: item.slug ? getBlogPostCanonicalUrl(item.slug) : item.href,
      category: item.category,
      description: post?.excerpt ?? item.category,
      publishedAt: item.publishedAt,
    };
  });
}
