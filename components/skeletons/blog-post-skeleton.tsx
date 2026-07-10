import {
  SkeletonArchiveRow,
  SkeletonBadge,
  SkeletonButtonRow,
  SkeletonParagraph,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

export function BlogPostSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading article" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <div className="mb-8">
          <Skeleton className="h-8 w-32 rounded-md" />
        </div>

        <article>
          <header className="space-y-4 border-b border-border pb-8">
            <SkeletonBadge />
            <Skeleton className="h-10 w-full max-w-2xl sm:h-11" />
            <Skeleton className="h-4 w-28" />
            <SkeletonParagraph lines={2} />
          </header>

          <Skeleton className="mt-8 aspect-[21/9] w-full rounded-xl sm:aspect-[2.4/1]" />

          <div className="mt-10 space-y-4">
            <SkeletonParagraph lines={4} />
            <Skeleton className="h-48 w-full rounded-lg" />
            <SkeletonParagraph lines={5} />
            <SkeletonParagraph lines={3} />
          </div>

          <footer className="mt-12 rounded-2xl border border-border bg-muted/20 px-6 py-5">
            <Skeleton className="h-4 w-full max-w-md" />
          </footer>
        </article>

        <section className="mt-12" aria-hidden>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-9 w-28 rounded-md" />
          </div>
          <div className="mt-4 flex flex-col overflow-hidden rounded-b-xl bg-card px-5 pb-5 pt-4 sm:min-h-[120px] sm:rounded-none sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-2 sm:dark:bg-transparent">
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonArchiveRow key={index} />
            ))}
          </div>
        </section>

        <section
          className="mt-14 rounded-xl bg-card px-6 py-12 text-center sm:px-10 sm:py-16 dark:bg-accent"
          aria-hidden
        >
          <Skeleton className="mx-auto h-8 w-48" />
          <SkeletonParagraph lines={2} className="mx-auto mt-3 max-w-xl" />
          <div className="mt-8 flex justify-center">
            <SkeletonButtonRow count={3} />
          </div>
        </section>
      </main>
    </>
  );
}
