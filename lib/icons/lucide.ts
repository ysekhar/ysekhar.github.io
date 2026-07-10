import type { LucideIcon } from "lucide-react";

/** Shared Tailwind size classes for Lucide icons. */
export const lucideIconSizes = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const;

export type LucideIconSize = keyof typeof lucideIconSizes;

export function lucideIconClassName(size: LucideIconSize = "md"): string {
  return lucideIconSizes[size];
}

export type { LucideIcon };
