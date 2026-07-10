import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function SkeletonScreenStatus({ label }: { label: string }) {
  return (
    <span className="sr-only" role="status">
      {label}
    </span>
  );
}

export function SkeletonKicker({ className }: { className?: string }) {
  return <Skeleton className={cn("h-3 w-24", className)} />;
}

export function SkeletonHeading({
  size = "lg",
  className,
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizeClass =
    size === "xl"
      ? "h-10 w-full max-w-xl sm:h-12"
      : size === "lg"
        ? "h-8 w-full max-w-lg sm:h-9"
        : size === "md"
          ? "h-7 w-full max-w-md"
          : "h-6 w-full max-w-sm";

  return <Skeleton className={cn(sizeClass, className)} />;
}

export function SkeletonParagraph({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-4 w-full",
            index === lines - 1 && "w-4/5",
            index === lines - 2 && lines > 2 && "w-[92%]",
          )}
        />
      ))}
    </div>
  );
}

export function SkeletonButtonRow({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-wrap gap-3">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-9 rounded-md",
            index === 0 ? "w-36" : "w-28",
          )}
        />
      ))}
    </div>
  );
}

export function SkeletonPillRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton
          key={index}
          className="h-8 rounded-full"
          style={{ width: `${5.5 + (index % 3) * 1.5}rem` }}
        />
      ))}
    </div>
  );
}

export function SkeletonCardGrid({
  count = 3,
  columns = 3,
}: {
  count?: number;
  columns?: 2 | 3;
}) {
  return (
    <div
      className={cn(
        "grid gap-4",
        columns === 3
          ? "home-grid home-grid-three"
          : "home-grid home-grid-two",
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="home-card space-y-3">
          <Skeleton className="h-5 w-2/5" />
          <SkeletonParagraph lines={3} />
        </div>
      ))}
    </div>
  );
}

export function SkeletonBadge({ className }: { className?: string }) {
  return <Skeleton className={cn("h-6 w-20 rounded-full", className)} />;
}

export function SkeletonFilterRow() {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton
          key={index}
          className="h-9 rounded-full"
          style={{ width: `${6.5 + index}rem` }}
        />
      ))}
      <Skeleton className="ml-auto hidden h-9 w-16 rounded-md md:block" />
    </div>
  );
}

export function SkeletonArchiveRow() {
  return (
    <div className="flex flex-col gap-3 rounded-xl px-4 py-5 sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-6">
      <Skeleton className="aspect-[16/10] w-full rounded-lg sm:aspect-[5/4] sm:w-28 sm:shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-6 w-full max-w-xl sm:h-7" />
        <div className="flex items-center justify-between gap-4">
          <SkeletonBadge />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonArchiveMonthGroup({
  rowCount = 3,
}: {
  rowCount?: number;
}) {
  return (
    <section className="space-y-4">
      <Skeleton className="h-8 w-40" />
      <div className="mt-4 flex flex-col overflow-hidden rounded-b-xl bg-card px-5 pb-5 pt-4 sm:min-h-[120px] sm:rounded-none sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-2 sm:dark:bg-transparent">
        {Array.from({ length: rowCount }, (_, index) => (
          <SkeletonArchiveRow key={index} />
        ))}
      </div>
    </section>
  );
}

export function SkeletonPagination() {
  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <Skeleton className="h-9 w-9 rounded-md" />
      <Skeleton className="h-9 w-9 rounded-md" />
      <Skeleton className="h-9 w-9 rounded-md" />
    </div>
  );
}

export function SkeletonProseSection({ titleWidth = "w-48" }: { titleWidth?: string }) {
  return (
    <section className="space-y-3">
      <Skeleton className={cn("h-7", titleWidth)} />
      <SkeletonParagraph lines={4} />
    </section>
  );
}
