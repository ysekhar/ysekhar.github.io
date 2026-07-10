/**
 * Shared classes for public-site navigation so links stay on semantic tokens
 * (muted-foreground, foreground, ring, opacity) instead of one-off utilities.
 */

/** Header primary navigation */
export const siteHeaderNavLinkClassName =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

/** Footer columns and similar dense link lists */
export const siteFooterLinkClassName =
  "text-sm text-foreground/90 transition-opacity hover:opacity-80";

/** Site map / legal blurbs — primary-colored inline refs */
export const siteProseInlineLinkClassName =
  "font-normal text-primary underline underline-offset-4 transition-opacity hover:opacity-80";

/** Entry title links in lists */
export const siteListTitleLinkClassName =
  "text-foreground transition-opacity hover:opacity-80";

/** Footer legal strip (inherits text-xs text-muted-foreground from nav) */
export const siteFooterLegalLinkClassName =
  "transition-colors hover:text-foreground";
