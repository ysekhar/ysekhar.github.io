import { getWritingFeedItems } from "@/lib/writing-feed";
import { SITE_ENTITY_SHORT_TAGLINE } from "@/lib/site-positioning";
import { getWritingsIndexCanonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = SITE_URL.replace(/\/$/, "");
  const feedUrl = `${baseUrl}/feed.xml`;
  const items = getWritingFeedItems();
  const lastBuildDate = new Date().toUTCString();

  const itemElements = items
    .map((item) => {
      const description = item.description;
      const pubDate = item.publishedAt
        ? new Date(item.publishedAt).toUTCString()
        : null;

      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.href)}</link>
      <guid isPermaLink="true">${escapeXml(item.href)}</guid>
      <description>${escapeXml(description)}</description>${pubDate ? `\n      <pubDate>${pubDate}</pubDate>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — Writings`)}</title>
    <link>${escapeXml(getWritingsIndexCanonicalUrl())}</link>
    <description>${escapeXml(SITE_ENTITY_SHORT_TAGLINE)}</description>
    <language>en-gb</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>
${itemElements}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
