import { describe, expect, it } from "vitest";

import {
  PERSON_ID,
  WEBSITE_ID,
  buildHomeJsonLdGraph,
  buildSpeakableWebPageJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/json-ld";
import { buildRobotsTxt } from "@/lib/robots-txt";
import { SITE_URL } from "@/lib/site";
import { getWritingFeedItems } from "@/lib/writing-feed";

describe("buildRobotsTxt", () => {
  it("includes llms discovery comments and AI crawlers", () => {
    const txt = buildRobotsTxt(SITE_URL);
    expect(txt).toContain(`# llms.txt: ${SITE_URL}/llms.txt`);
    expect(txt).toContain(`# ai.txt: ${SITE_URL}/ai.txt`);
    expect(txt).toContain("User-Agent: ClaudeBot");
    expect(txt).toContain("User-Agent: GPTBot");
    expect(txt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});

describe("json-ld graph", () => {
  it("assigns stable @id values", () => {
    const person = buildHomeJsonLdGraph()["@graph"] as Record<
      string,
      unknown
    >[];
    const personNode = person.find((node) => node["@type"] === "Person");
    const websiteNode = person.find((node) => node["@type"] === "WebSite");

    expect(personNode?.["@id"]).toBe(PERSON_ID);
    expect(websiteNode?.["@id"]).toBe(WEBSITE_ID);
  });

  it("includes SiteNavigationElement entries on WebSite", () => {
    const website = buildWebsiteJsonLd();
    const mainEntity = website.mainEntity as {
      itemListElement: { name: string }[];
    };

    expect(mainEntity.itemListElement.some((item) => item.name === "Writings")).toBe(
      true
    );
    expect(
      mainEntity.itemListElement.some((item) => item.name === "Schedule a call")
    ).toBe(true);
  });

  it("builds speakable WebPage with css selectors", () => {
    const page = buildSpeakableWebPageJsonLd({
      name: "Test",
      url: SITE_URL,
      cssSelector: ["#speakable-hero-line"],
    });

    const speakable = page.speakable as { cssSelector: string[] };
    expect(speakable.cssSelector).toContain("#speakable-hero-line");
  });
});

describe("writing feed", () => {
  it("flattens curated writing links", () => {
    const items = getWritingFeedItems();
    expect(items.length).toBeGreaterThan(5);
    expect(items.every((item) => item.href.startsWith("http"))).toBe(true);
  });
});
