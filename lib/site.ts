import { SITE_ENTITY_SHORT_TAGLINE } from "@/lib/site-positioning";

export const SITE_URL = "https://www.yogish-sekhar.com";

export const SITE_NAME = "Yogish Sekhar";

export const WRITINGS_PATH = "/writings" as const;

export const SITE_TAGLINE = SITE_ENTITY_SHORT_TAGLINE;

export function getWritingsIndexPath(): string {
  return WRITINGS_PATH;
}

export function getWritingPath(slug: string): string {
  return `${WRITINGS_PATH}/${slug}`;
}

export function getWritingCanonicalUrl(slug: string): string {
  return `${SITE_URL.replace(/\/$/, "")}${getWritingPath(slug)}`;
}

export function getWritingsIndexCanonicalUrl(): string {
  return `${SITE_URL.replace(/\/$/, "")}${WRITINGS_PATH}`;
}
