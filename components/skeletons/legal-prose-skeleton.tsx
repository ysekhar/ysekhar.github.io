import {
  SkeletonParagraph,
  SkeletonProseSection,
  SkeletonScreenStatus,
} from "@/components/skeletons/skeleton-blocks";
import { Skeleton } from "@/components/ui/skeleton";

export function LegalProseSkeleton() {
  return (
    <>
      <SkeletonScreenStatus label="Loading page" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
        <article className="space-y-6">
          <header className="space-y-3 border-b border-border pb-6">
            <Skeleton className="h-12 w-56 md:h-14" />
            <Skeleton className="h-4 w-40" />
            <SkeletonParagraph lines={3} />
          </header>

          <SkeletonProseSection titleWidth="w-44" />
          <SkeletonProseSection titleWidth="w-52" />
          <SkeletonProseSection titleWidth="w-40" />
          <SkeletonProseSection titleWidth="w-56" />
          <SkeletonProseSection titleWidth="w-48" />
          <SkeletonProseSection titleWidth="w-36" />

          <div className="pt-6">
            <Skeleton className="h-10 w-36 rounded-md" />
          </div>
        </article>
      </main>
    </>
  );
}
