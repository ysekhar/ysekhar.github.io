import {
  BLOG_CONTENT_TYPE_OPTIONS,
  getBlogPosts,
  getBlogContentTypeLabel,
  type BlogContentType,
  type BlogCoverImage,
} from "@/lib/blog-posts";
import { getWritingCanonicalUrl, getWritingPath, WRITINGS_PATH } from "@/lib/site";

export type { BlogContentType };
export { BLOG_CONTENT_TYPE_OPTIONS, getBlogContentTypeLabel } from "@/lib/blog-posts";

export type BlogArchiveItem = {
  id: string;
  title: string;
  href: string;
  category: string;
  categorySlug: string;
  categoryLabel: string;
  contentType: BlogContentType;
  publishedAt?: string;
  kind: "post";
  slug: string;
  external: false;
  coverImage: BlogCoverImage;
};

export function getBlogArchiveItems(): BlogArchiveItem[] {
  return getBlogPosts().map((post) => ({
    id: post.slug,
    slug: post.slug,
    title: post.title,
    href: getWritingPath(post.slug),
    category: getBlogContentTypeLabel(post.contentType),
    categorySlug: post.contentType,
    categoryLabel: getBlogContentTypeLabel(post.contentType),
    contentType: post.contentType,
    publishedAt: post.publishedAt,
    kind: "post",
    external: false,
    coverImage: post.coverImage,
  }));
}

export function getBlogPostsForArchive(): BlogArchiveItem[] {
  return getBlogArchiveItems();
}

export function getRelatedBlogPosts(
  slug: string,
  contentType: BlogContentType,
  limit = 3,
): BlogArchiveItem[] {
  const posts = getBlogPostsForArchive().filter((item) => item.slug !== slug);
  const sameType = posts.filter((item) => item.contentType === contentType);
  const otherPosts = posts.filter((item) => item.contentType !== contentType);
  const ordered = orderBlogArchiveItems([...sameType, ...otherPosts]);

  return ordered.slice(0, limit);
}

export function getBlogCategoryOptions(): {
  slug: BlogContentType;
  title: string;
}[] {
  return BLOG_CONTENT_TYPE_OPTIONS.map((option) => ({
    slug: option.slug,
    title: option.title,
  }));
}

export type BlogArchiveFilterState = {
  category: BlogContentType | null;
  year: string | null;
  month: string | null;
};

function parsePublishedDate(isoDate: string | undefined): Date | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function getBlogYearOptions(): { value: string; label: string }[] {
  const years = new Set<number>();

  for (const item of getBlogPostsForArchive()) {
    const date = parsePublishedDate(item.publishedAt);
    if (date) years.add(date.getUTCFullYear());
  }

  return [...years]
    .sort((a, b) => b - a)
    .map((year) => ({
      value: String(year),
      label: String(year),
    }));
}

export function getBlogMonthOptions(
  activeYear: string | null,
): { value: string; label: string }[] {
  const months = new Set<number>();

  for (const item of getBlogPostsForArchive()) {
    const date = parsePublishedDate(item.publishedAt);
    if (!date) continue;

    if (activeYear && String(date.getUTCFullYear()) !== activeYear) continue;

    months.add(date.getUTCMonth() + 1);
  }

  return [...months]
    .sort((a, b) => b - a)
    .map((month) => ({
      value: String(month),
      label: new Intl.DateTimeFormat("en-GB", { month: "long" }).format(
        new Date(Date.UTC(2024, month - 1, 1)),
      ),
    }));
}

export function buildBlogArchiveHref(
  filters: Partial<BlogArchiveFilterState & { page?: number | null }>,
): string {
  const params = new URLSearchParams();

  if (filters.category) params.set("category", filters.category);
  if (filters.year) params.set("year", filters.year);
  if (filters.month) params.set("month", filters.month);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  const query = params.toString();
  return query ? `${WRITINGS_PATH}?${query}` : WRITINGS_PATH;
}

export function hasActiveBlogArchiveFilters(
  filters: BlogArchiveFilterState,
): boolean {
  return (
    filters.category !== null ||
    filters.year !== null ||
    filters.month !== null
  );
}

function isBlogContentType(value: string): value is BlogContentType {
  return value === "article" || value === "presentation" || value === "video";
}

export function parseBlogContentTypeFilter(
  value: string | null | undefined,
): BlogContentType | null {
  const trimmed = value?.trim();
  if (!trimmed || !isBlogContentType(trimmed)) return null;
  return trimmed;
}

export function filterBlogArchiveItems(
  items: BlogArchiveItem[],
  filters: BlogArchiveFilterState,
): BlogArchiveItem[] {
  let filtered = items;

  if (filters.category) {
    filtered = filtered.filter(
      (item) => item.contentType === filters.category,
    );
  }

  if (filters.year || filters.month) {
    filtered = filtered.filter((item) => {
      const date = parsePublishedDate(item.publishedAt);
      if (!date) return false;

      if (filters.year && String(date.getUTCFullYear()) !== filters.year) {
        return false;
      }

      if (
        filters.month &&
        String(date.getUTCMonth() + 1) !== filters.month
      ) {
        return false;
      }

      return true;
    });
  }

  return filtered;
}

export const BLOG_ARCHIVE_PAGE_SIZE = 10;

export function orderBlogArchiveItems(items: BlogArchiveItem[]): BlogArchiveItem[] {
  return [...items].sort((a, b) => {
    const aTime = parsePublishedDate(a.publishedAt)?.getTime() ?? 0;
    const bTime = parsePublishedDate(b.publishedAt)?.getTime() ?? 0;
    return bTime - aTime;
  });
}

export function paginateBlogArchiveItems(
  items: BlogArchiveItem[],
  page: number,
  pageSize: number = BLOG_ARCHIVE_PAGE_SIZE,
): {
  items: BlogArchiveItem[];
  page: number;
  totalPages: number;
  totalItems: number;
} {
  const ordered = orderBlogArchiveItems(items);
  const totalItems = ordered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: ordered.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    totalItems,
  };
}

export function groupBlogArchiveByMonth(
  items: BlogArchiveItem[],
): Map<string, BlogArchiveItem[]> {
  const groups = new Map<string, BlogArchiveItem[]>();

  for (const item of items) {
    if (!item.publishedAt) continue;

    const date = new Date(item.publishedAt);
    if (Number.isNaN(date.getTime())) continue;

    const key = new Intl.DateTimeFormat("en-GB", {
      year: "numeric",
      month: "long",
    }).format(date);

    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }

  return groups;
}

export function formatBlogArchiveDate(isoDate: string | undefined): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function getBlogPostCanonicalUrl(slug: string): string {
  return getWritingCanonicalUrl(slug);
}
