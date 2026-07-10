import { SITE_URL } from "@/lib/site";

export const OG_SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const OG_IMAGE_PATH = "/opengraph-image";

export function getAbsoluteOgImageUrl(): string {
  const base = SITE_URL.replace(/\/$/, "");
  return `${base}${OG_IMAGE_PATH}`;
}

export function buildOgImageMetadata() {
  const url = getAbsoluteOgImageUrl();
  return {
    url,
    width: OG_SOCIAL_IMAGE_SIZE.width,
    height: OG_SOCIAL_IMAGE_SIZE.height,
    alt: "Yogish Sekhar — Semiconductor Engineering Executive",
  };
}
