import {
  SkeletonButtonRow,
  SkeletonHeading,
  SkeletonKicker,
  SkeletonParagraph,
  SkeletonPillRow,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

function AboutSectionSkeleton({
  pills = false,
  list = false,
}: {
  pills?: boolean;
  list?: boolean;
}) {
  return (
    <section className="border-t border-border pt-12 first:border-t-0 first:pt-0">
      <SkeletonKicker />
      <SkeletonHeading size="lg" className="mt-2" />
      {pills ? <SkeletonPillRow count={4} /> : null}
      {list ? <SkeletonParagraph lines={4} className="mt-4 max-w-3xl" /> : null}
    </section>
  );
}

export function AboutPageSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading about page" />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header className="space-y-4 border-b border-border pb-8">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-12 w-full max-w-lg md:h-14" />
          <Skeleton className="h-6 w-full max-w-3xl" />
          <Skeleton className="h-4 w-full max-w-2xl" />
          <SkeletonParagraph lines={2} className="max-w-3xl" />
          <SkeletonParagraph lines={1} className="max-w-3xl" />
          <SkeletonButtonRow count={2} />
        </header>

        <div className="mt-12 space-y-12">
          <AboutSectionSkeleton pills />
          <AboutSectionSkeleton list />
          <AboutSectionSkeleton list />
          <section className="home-section-band border-t border-border pt-12">
            <SkeletonKicker />
            <SkeletonHeading size="lg" className="mt-2" />
            <div className="home-stats-strip mt-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full rounded-lg" />
              ))}
            </div>
          </section>
          <AboutSectionSkeleton list />
          <AboutSectionSkeleton pills />
          <AboutSectionSkeleton list />
          <AboutSectionSkeleton list />
        </div>
      </main>
    </>
  );
}
