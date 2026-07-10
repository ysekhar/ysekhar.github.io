import { ABOUT_FAQ, BOOK_CALENDAR_HREF, SOCIAL } from "@/lib/content";
import { SITE_NAV_ITEMS, SITE_PRIMARY_CTA } from "@/lib/site-nav";
import {
  POSITIONING_JOB_TITLE,
  SITE_ENTITY_DISAMBIGUATING_DESCRIPTION,
  SITE_ENTITY_KNOWS_ABOUT,
  SITE_ENTITY_PERSON_DESCRIPTION,
} from "@/lib/site-positioning";
import { SITE_NAME, SITE_URL, getWritingsIndexCanonicalUrl } from "@/lib/site";

const SITE_ROOT = SITE_URL.replace(/\/$/, "");

export const PERSON_ID = `${SITE_ROOT}/#person`;
export const WEBSITE_ID = `${SITE_ROOT}/#website`;

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    url: SITE_ROOT,
    jobTitle: POSITIONING_JOB_TITLE,
    description: SITE_ENTITY_PERSON_DESCRIPTION,
    disambiguatingDescription: SITE_ENTITY_DISAMBIGUATING_DESCRIPTION,
    sameAs: [SOCIAL.linkedin, SOCIAL.github, SOCIAL.medium],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Chicago Booth School of Business",
    },
    knowsAbout: [...SITE_ENTITY_KNOWS_ABOUT],
  };
}

export function buildWebsiteJsonLd(): Record<string, unknown> {
  const buildDate = new Date().toISOString().slice(0, 10);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_ROOT,
    description: SITE_ENTITY_PERSON_DESCRIPTION,
    dateModified: buildDate,
    publisher: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        ...SITE_NAV_ITEMS.map((item) => ({
          "@type": "SiteNavigationElement",
          name: item.name,
          url: `${SITE_ROOT}${item.href}`,
        })),
        {
          "@type": "SiteNavigationElement",
          name: SITE_PRIMARY_CTA.name,
          url: SITE_PRIMARY_CTA.href,
        },
      ],
    },
  };
}

export function buildSpeakableWebPageJsonLd(options: {
  name: string;
  url: string;
  cssSelector: string[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: options.name,
    url: options.url,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: options.cssSelector,
    },
  };
}

export function buildHomeJsonLdGraph(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      buildWebsiteJsonLd(),
      buildSpeakableWebPageJsonLd({
        name: `${SITE_NAME} — Home`,
        url: SITE_ROOT,
        cssSelector: ["#speakable-hero-line"],
      }),
    ],
  };
}

export function buildBlogPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${SITE_NAME} — Writings`,
        url: getWritingsIndexCanonicalUrl(),
        description:
          "Curated writing on open silicon engineering, EDA market structure, methodology, and secure silicon.",
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildAboutPageJsonLd(): Record<string, unknown> {
  const buildDate = new Date().toISOString().slice(0, 10);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...buildPersonJsonLd(),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: BOOK_CALENDAR_HREF,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        name: `${SITE_NAME} — About`,
        url: `${SITE_ROOT}/about`,
        description: SITE_ENTITY_PERSON_DESCRIPTION,
        dateModified: buildDate,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      buildSpeakableWebPageJsonLd({
        name: `${SITE_NAME} — About`,
        url: `${SITE_ROOT}/about`,
        cssSelector: ["#about-entity-summary"],
      }),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: ABOUT_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildWorkPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${SITE_NAME} — Work`,
        url: `${SITE_ROOT}/work`,
        description:
          "Advisory areas, focus layers, and domain expertise for open silicon engineering and EDA strategy.",
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
      },
    ],
  };
}
