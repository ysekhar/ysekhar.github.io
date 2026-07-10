import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildBlogArchiveHref,
  type BlogArchiveFilterState,
} from "@/lib/blog-archive";

type BlogArchivePaginationProps = {
  filters: BlogArchiveFilterState;
  page: number;
  totalPages: number;
};

export function BlogArchivePagination({
  filters,
  page,
  totalPages,
}: BlogArchivePaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Blog pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-3"
    >
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        asChild={page > 1}
      >
        {page > 1 ? (
          <Link href={buildBlogArchiveHref({ ...filters, page: page - 1 })}>
            <ChevronLeft className="size-4" />
            Previous
          </Link>
        ) : (
          <>
            <ChevronLeft className="size-4" />
            Previous
          </>
        )}
      </Button>

      <span className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </span>

      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        asChild={page < totalPages}
      >
        {page < totalPages ? (
          <Link href={buildBlogArchiveHref({ ...filters, page: page + 1 })}>
            Next
            <ChevronRight className="size-4" />
          </Link>
        ) : (
          <>
            Next
            <ChevronRight className="size-4" />
          </>
        )}
      </Button>
    </nav>
  );
}
