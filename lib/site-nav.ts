import { BOOK_CALENDAR_HREF } from "@/lib/content";

/** Primary site navigation — keep in sync with JSON-LD SiteNavigationElement. */
export const SITE_NAV_ITEMS = [
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Writings", href: "/writings" },
] as const;

export const SITE_PRIMARY_CTA = {
  name: "Schedule a call",
  href: BOOK_CALENDAR_HREF,
} as const;
