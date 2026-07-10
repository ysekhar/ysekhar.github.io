import Image from "next/image";

import type { BlogCoverImage } from "@/lib/blog-posts";
import { cn } from "@/lib/utils";

type BlogCoverImageProps = {
  cover: BlogCoverImage;
  /** Visual size variant for list, card, or article hero. */
  variant?: "thumb" | "card" | "hero";
  className?: string;
  /** When true, show photographer credit under the image. */
  showAttribution?: boolean;
  priority?: boolean;
};

const VARIANT_CLASS: Record<
  NonNullable<BlogCoverImageProps["variant"]>,
  string
> = {
  thumb: "aspect-[16/10] w-full sm:aspect-[5/4] sm:w-28 sm:shrink-0",
  card: "aspect-[16/10] w-full",
  hero: "aspect-[21/9] w-full sm:aspect-[2.4/1]",
};

export function BlogCoverImageView({
  cover,
  variant = "card",
  className,
  showAttribution = false,
  priority = false,
}: BlogCoverImageProps) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          VARIANT_CLASS[variant],
          variant === "thumb" && "rounded-lg",
          variant === "card" && "rounded-none",
          variant === "hero" && "rounded-xl",
        )}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes={
            variant === "thumb"
              ? "(max-width: 640px) 100vw, 112px"
              : variant === "hero"
                ? "(max-width: 768px) 100vw, 768px"
                : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-[transform,opacity] duration-300 ease-out motion-safe:group-hover:scale-[1.02]"
        />
      </div>
      {showAttribution ? (
        <figcaption className="mt-2 text-xs text-muted-foreground">
          {cover.attribution}
        </figcaption>
      ) : (
        <span className="sr-only">{cover.attribution}</span>
      )}
    </figure>
  );
}
