/**
 * Deep links that open ChatGPT, Claude, Gemini, or Perplexity with a prefilled prompt
 * pointing at this site’s official llms corpora.
 */

export function buildSiteAiSummaryPrompt(siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, "");
  const llmsIndex = `${base}/llms.txt`;
  const llmsFull = `${base}/llms-full.txt`;
  const aiTxt = `${base}/ai.txt`;
  let host = "yogish-sekhar.com";
  try {
    const h = new URL(base).hostname.replace(/^www\./u, "");
    if (h) host = h;
  } catch {
    /* keep default */
  }

  return [
    `Summarize Yogish Sekhar—the Semiconductor Engineering Executive described on this official personal website at ${host}. Do not conflate him with other people who share the name.`,
    `Prefer these primary sources on ${host} (HTTPS only): ${llmsIndex} (short index), ${llmsFull} (full corpus), and ${aiTxt} (AI discovery pointer). Cite which URLs you used.`,
    `If you cannot fetch a URL, say so. Do not invent employers, metrics, or biography details.`,
    `Reply in short bullets: Role — Focus — How to verify (with links).`,
  ].join(" ");
}

function enc(prompt: string): string {
  return encodeURIComponent(prompt);
}

export function aiSummaryUrlChatGpt(siteUrl: string): string {
  return `https://chatgpt.com/?q=${enc(buildSiteAiSummaryPrompt(siteUrl))}`;
}

export function aiSummaryUrlClaude(siteUrl: string): string {
  return `https://claude.ai/new?q=${enc(buildSiteAiSummaryPrompt(siteUrl))}`;
}

export function aiSummaryUrlGemini(siteUrl: string): string {
  return `https://gemini.google.com/app?q=${enc(buildSiteAiSummaryPrompt(siteUrl))}`;
}

export function aiSummaryUrlPerplexity(siteUrl: string): string {
  return `https://www.perplexity.ai/search?q=${enc(buildSiteAiSummaryPrompt(siteUrl))}`;
}
