import {
  SkeletonButtonRow,
  SkeletonCardGrid,
  SkeletonHeading,
  SkeletonKicker,
  SkeletonParagraph,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

function WorkSectionSkeleton({
  cards = 0,
  list = false,
}: {
  cards?: number;
  list?: boolean;
}) {
  return (
    <section className="border-t border-border pt-12 first:border-t-0 first:pt-0">
      <SkeletonKicker />
      <SkeletonHeading size="lg" className="mt-2" />
      {list ? <SkeletonParagraph lines={3} className="mt-4 max-w-3xl" /> : null}
      {cards > 0 ? (
        <div className="mt-6">
          <SkeletonCardGrid count={cards} columns={cards === 3 ? 3 : 2} />
        </div>
      ) : null}
    </section>
  );
}

export function WorkPageSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading work page" />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <header className="space-y-4 border-b border-border pb-8">
          <Skeleton className="h-12 w-48 md:h-14" />
          <SkeletonParagraph lines={2} className="max-w-3xl" />
        </header>

        <div className="mt-12 space-y-12">
          <WorkSectionSkeleton cards={3} />
          <WorkSectionSkeleton cards={4} />
          <WorkSectionSkeleton list />
          <SkeletonButtonRow count={2} />
        </div>
      </main>
    </>
  );
}
