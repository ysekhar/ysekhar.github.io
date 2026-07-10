import { SITE_URL } from "@/lib/site";

/** AI crawlers explicitly allowed (AEO citation-friendly). */
export const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "anthropic-ai",
  "ClaudeBot",
  "Claude-Web",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
] as const;

export function buildRobotsTxt(baseUrl: string = SITE_URL): string {
  const base = baseUrl.replace(/\/$/, "");
  const lines: string[] = [
    `# llms.txt: ${base}/llms.txt`,
    `# llms-full.txt: ${base}/llms-full.txt`,
    `# ai.txt: ${base}/ai.txt`,
    "",
    "User-Agent: *",
    "Allow: /",
    "",
  ];

  for (const bot of AI_CRAWLERS) {
    lines.push(`User-Agent: ${bot}`, "Allow: /", "");
  }

  lines.push(`Sitemap: ${base}/sitemap.xml`);
  return lines.join("\n");
}
