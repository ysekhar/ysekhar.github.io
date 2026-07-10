"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** 0-based index for stagger delay (CSS handles delay). */
  staggerIndex?: number;
  /** When false, content is always visible (no scroll-reveal). */
  reveal?: boolean;
}

export function SectionReveal({
  children,
  className,
  staggerIndex,
  reveal = true,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [intersectionVisible, setIntersectionVisible] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const visible = !reveal || reduceMotion || intersectionVisible;

  useEffect(() => {
    if (!reveal || reduceMotion) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIntersectionVisible(true);
        }
      },
      { root: null, threshold: 0, rootMargin: "100px 0px 100px 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [reduceMotion, reveal]);

  return (
    <div
      ref={ref}
      className={cn("reveal-root", className)}
      data-visible={visible ? "true" : "false"}
      data-stagger-index={staggerIndex}
    >
      {children}
    </div>
  );
}
