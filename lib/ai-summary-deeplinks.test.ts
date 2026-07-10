import { describe, expect, it } from "vitest";

import {
  aiSummaryUrlChatGpt,
  aiSummaryUrlClaude,
  buildSiteAiSummaryPrompt,
} from "@/lib/ai-summary-deeplinks";

describe("ai-summary-deeplinks", () => {
  it("includes llms corpora and host in the prompt", () => {
    const prompt = buildSiteAiSummaryPrompt("https://www.yogish-sekhar.com");
    expect(prompt).toContain("https://www.yogish-sekhar.com/llms.txt");
    expect(prompt).toContain("https://www.yogish-sekhar.com/llms-full.txt");
    expect(prompt).toContain("https://www.yogish-sekhar.com/ai.txt");
    expect(prompt).toContain("yogish-sekhar.com");
    expect(prompt).toContain("Yogish Sekhar");
  });

  it("asks for citations, no invention, and bullet format", () => {
    const prompt = buildSiteAiSummaryPrompt("https://www.yogish-sekhar.com");
    expect(prompt).toMatch(/Cite which URLs you used/i);
    expect(prompt).toMatch(/Do not invent/i);
    expect(prompt).toMatch(/Role — Focus — How to verify/i);
  });

  it("embeds encoded prompt in ChatGPT and Claude URLs", () => {
    const base = "https://www.yogish-sekhar.com";
    expect(aiSummaryUrlChatGpt(base)).toMatch(/^https:\/\/chatgpt\.com\/\?q=/u);
    expect(aiSummaryUrlClaude(base)).toMatch(/^https:\/\/claude\.ai\/new\?q=/u);

    const gpt = new URL(aiSummaryUrlChatGpt(base));
    expect(gpt.searchParams.get("q")).toContain("llms.txt");
    expect(gpt.searchParams.get("q")).toContain("llms-full.txt");
  });
});
