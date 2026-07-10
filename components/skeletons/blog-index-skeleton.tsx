import {
  SkeletonArchiveMonthGroup,
  SkeletonFilterRow,
  SkeletonHeading,
  SkeletonPagination,
  SkeletonParagraph,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

export function BlogIndexSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading blog" />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header>
          <SkeletonHeading size="xl" className="max-w-32" />
        </header>

        <div className="mt-8 min-w-0">
          <SkeletonFilterRow />
        </div>

        <div className="mt-6 min-w-0 space-y-12">
          <SkeletonArchiveMonthGroup rowCount={3} />
          <SkeletonArchiveMonthGroup rowCount={2} />
        </div>

        <SkeletonPagination />

        <section
          className="mt-12 rounded-2xl border border-border bg-muted/20 px-6 py-8 sm:mt-16"
          aria-hidden
        >
          <Skeleton className="h-8 w-40" />
          <SkeletonParagraph lines={2} className="mt-2 max-w-2xl" />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-9 w-32 shrink-0 rounded-md" />
          </div>
        </section>
      </main>
    </>
  );
}
