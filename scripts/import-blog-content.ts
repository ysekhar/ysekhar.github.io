import fs from "node:fs";
import path from "node:path";

import { BLOG_POSTS } from "../lib/blog-posts";

const OUTPUT_DIR = path.join(process.cwd(), "content", "blog");
const USER_AGENT = "Mozilla/5.0 (compatible; YogishBlogImporter/1.0)";

function decodeHtml(text: string): string {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function cleanMarkdown(text: string): string {
  return text
    .replace(/[\t ]+\n/g, "\n")
    .replace(/\n[\t ]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function githubBlobToRaw(url: string): string {
  return url
    .replace("https://github.com/", "https://raw.githubusercontent.com/")
    .replace("/blob/", "/");
}

function stripLinkedInChrome(text: string): string {
  const lines = text.split("\n");
  const endIndex = lines.findIndex((line) =>
    /^Like$|^Comment$|^Recommended by LinkedIn$|^## More articles by Yogish Sekhar$|^## Others also viewed$|^## Explore content categories$/.test(
      line.trim(),
    ),
  );

  const bodyLines = endIndex >= 0 ? lines.slice(0, endIndex) : lines;
  return bodyLines.join("\n").trim();
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return response.text();
}

async function fetchLinkedInArticle(url: string): Promise<string> {
  const html = await fetchText(url);
  const articleMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const source = articleMatch?.[1] ?? html;

  const text = source
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<h2[^>]*>/gi, "\n\n## ")
    .replace(/<h3[^>]*>/gi, "\n\n### ")
    .replace(/<\/h[23]>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/li>/gi, "")
    .replace(/<hr[^>]*>/gi, "\n\n---\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return stripLinkedInChrome(text);
}

async function fetchGitHubPullRequest(url: string): Promise<string> {
  const match = url.match(
    /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/,
  );

  if (!match) {
    throw new Error(`Unsupported GitHub pull request URL: ${url}`);
  }

  const [, owner, repo, number] = match;
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/pulls/${number}`;
  const response = await fetch(apiUrl, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": USER_AGENT,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${apiUrl}: ${response.status}`);
  }

  const data = (await response.json()) as {
    title?: string;
    body?: string | null;
  };

  const title = data.title?.trim() ?? "Untitled";
  const body = data.body?.trim() ?? "";

  return body ? `# ${title}\n\n${body}` : `# ${title}`;
}

async function fetchZeroRiscArticle(url: string): Promise<string> {
  const html = await fetchText(url);
  const dateMatch = html.match(/>(\d{4}-\d{2}-\d{2})</);
  const dateLine = dateMatch ? `Published ${dateMatch[1]}\n\n` : "";

  const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => decodeHtml(match[1].replace(/<[^>]+>/g, "").trim()))
    .filter((text) => text.length > 80)
    .filter(
      (text) =>
        !/(About Us|Get Started|Talk to us|Open SourceBlog|BlogPavona|CareersWork)/i.test(
          text,
        ),
    );

  const headings = [...html.matchAll(/<(h[23])[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((match) => {
      const level = match[1] === "h2" ? "##" : "###";
      const text = decodeHtml(match[2].replace(/<[^>]+>/g, "").trim());
      return text.length > 3 ? `${level} ${text}` : "";
    })
    .filter(Boolean);

  return `${dateLine}${paragraphs.join("\n\n")}${headings.length ? `\n\n${headings.join("\n\n")}` : ""}`;
}

async function fetchBlogPostMarkdown(sourceUrl: string): Promise<string> {
  if (sourceUrl.includes("linkedin.com/pulse")) {
    return fetchLinkedInArticle(sourceUrl);
  }

  if (sourceUrl.includes("github.com") && sourceUrl.includes("/pull/")) {
    return fetchGitHubPullRequest(sourceUrl);
  }

  if (sourceUrl.includes("github.com") && sourceUrl.includes("/blob/")) {
    return fetchText(githubBlobToRaw(sourceUrl));
  }

  if (sourceUrl.includes("raw.githubusercontent.com")) {
    return fetchText(sourceUrl);
  }

  if (sourceUrl.includes("zerorisc.com/blog/")) {
    return fetchZeroRiscArticle(sourceUrl);
  }

  throw new Error(`Unsupported blog source URL: ${sourceUrl}`);
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const post of BLOG_POSTS) {
    const outputPath = path.join(OUTPUT_DIR, `${post.slug}.md`);

    console.log(`Importing ${post.slug}...`);
    const markdown = cleanMarkdown(await fetchBlogPostMarkdown(post.sourceUrl));
    fs.writeFileSync(outputPath, `${markdown}\n`, "utf8");
    console.log(`Wrote ${outputPath}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
