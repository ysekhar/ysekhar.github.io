/**
 * Lightweight analytics — Vercel Analytics only (no GA4 / cookie banner).
 * Call from client components only.
 */

export type AnalyticsProps = Record<string, string | number>;

export function trackEvent(name: string, props?: AnalyticsProps): void {
  if (typeof window === "undefined") {
    return;
  }

  void import("@vercel/analytics").then(({ track }) => {
    track(name, props);
  });
}
