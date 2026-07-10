import { HomeFooter } from "@/components/home/home-footer";
import { HomeNav } from "@/components/home/home-nav";
import {
  SkeletonButtonRow,
  SkeletonCardGrid,
  SkeletonHeading,
  SkeletonKicker,
  SkeletonParagraph,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

function HomeHeroSkeleton() {
  return (
    <header className="home-hero">
      <div className="home-wrap space-y-4">
        <Skeleton className="h-12 w-64 sm:h-14" />
        <Skeleton className="h-6 w-full max-w-2xl" />
        <SkeletonParagraph lines={2} className="max-w-3xl" />
        <Skeleton className="h-4 w-full max-w-md" />
        <SkeletonButtonRow count={2} />
      </div>
    </header>
  );
}

function HomeSectionSkeleton({
  split = false,
  cards = 0,
}: {
  split?: boolean;
  cards?: number;
}) {
  return (
    <section>
      <div className="home-wrap">
        {split ? (
          <div className="home-split">
            <div className="space-y-4">
              <SkeletonKicker />
              <SkeletonHeading size="lg" />
            </div>
            <SkeletonParagraph lines={4} />
          </div>
        ) : (
          <div className="space-y-4">
            <SkeletonKicker />
            <SkeletonHeading size="lg" />
            <SkeletonParagraph lines={2} className="max-w-3xl" />
            {cards > 0 ? (
              <SkeletonCardGrid
                count={cards}
                columns={cards === 2 ? 2 : 3}
              />
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

export function HomePageSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading home page" />
      <HomeNav />
      <HomeHeroSkeleton />
      <main className="home-main space-y-16">
        <HomeSectionSkeleton split />
        <HomeSectionSkeleton />
        <HomeSectionSkeleton />
      </main>
      <HomeFooter />
    </>
  );
}
