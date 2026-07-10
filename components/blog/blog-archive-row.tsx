import Link from "next/link";

import { BlogCategoryBadge } from "@/components/blog/blog-category-badge";
import { BlogCoverImageView } from "@/components/blog/blog-cover-image";
import {
  type BlogArchiveItem,
  formatBlogArchiveDate,
} from "@/lib/blog-archive";
import { cn } from "@/lib/utils";

type BlogArchiveRowProps = {
  item: BlogArchiveItem;
  className?: string;
};

export function BlogArchiveRow({ item, className }: BlogArchiveRowProps) {
  const dateLabel = formatBlogArchiveDate(item.publishedAt);

  return (
    <Link
      href={item.href}
      className={cn(
        "group flex min-h-11 flex-col gap-3 rounded-xl px-4 py-5 transition-colors sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-6",
        "hover:bg-neutral-200/80 dark:hover:bg-neutral-800/80",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <BlogCoverImageView
        cover={item.coverImage}
        variant="thumb"
        className="sm:self-start"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="min-w-0 text-lg font-medium leading-snug text-foreground transition-opacity group-hover:opacity-80 sm:text-xl">
          {item.title}
        </h3>

        <div className="flex items-center justify-between gap-4">
          <BlogCategoryBadge label={item.categoryLabel} />
          {dateLabel ? (
            <div className="shrink-0 text-xs text-muted-foreground sm:text-sm">
              {dateLabel}
            </div>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
