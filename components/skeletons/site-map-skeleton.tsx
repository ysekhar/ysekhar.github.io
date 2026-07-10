import { SkeletonParagraph, SkeletonScreenStatus } from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

function SiteMapGroupSkeleton({ linkCount = 4 }: { linkCount?: number }) {
  return (
    <section>
      <Skeleton className="h-3 w-24" />
      <ul className="mt-3 space-y-2">
        {Array.from({ length: linkCount }, (_, index) => (
          <li key={index}>
            <Skeleton
              className="h-5"
              style={{ width: `${8 + (index % 3) * 2}rem` }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteMapSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading site map" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <div className="mb-8">
          <Skeleton className="h-8 w-36 rounded-md" />
        </div>

        <header className="space-y-3 border-b border-border pb-6">
          <Skeleton className="h-12 w-48 md:h-14" />
          <SkeletonParagraph lines={2} />
        </header>

        <div className="mt-8 space-y-10">
          <SiteMapGroupSkeleton linkCount={3} />
          <SiteMapGroupSkeleton linkCount={8} />
          <SiteMapGroupSkeleton linkCount={4} />
          <SiteMapGroupSkeleton linkCount={3} />
        </div>
      </main>
    </>
  );
}
