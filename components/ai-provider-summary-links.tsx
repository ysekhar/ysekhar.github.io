import { Button } from "@/components/ui/button";
import {
  aiSummaryUrlChatGpt,
  aiSummaryUrlClaude,
  aiSummaryUrlGemini,
  aiSummaryUrlPerplexity,
} from "@/lib/ai-summary-deeplinks";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const PROVIDERS = [
  {
    id: "chatgpt",
    label: "ChatGPT",
    iconSrc: "/brand/ai/openai.svg",
    href: aiSummaryUrlChatGpt,
  },
  {
    id: "claude",
    label: "Claude",
    iconSrc: "/brand/ai/anthropic.svg",
    href: aiSummaryUrlClaude,
  },
  {
    id: "gemini",
    label: "Gemini",
    iconSrc: "/brand/ai/googlegemini.svg",
    href: aiSummaryUrlGemini,
  },
  {
    id: "perplexity",
    label: "Perplexity",
    iconSrc: "/brand/ai/perplexity.svg",
    href: aiSummaryUrlPerplexity,
  },
] as const;

function providerAriaLabel(provider: string): string {
  return `${provider} (third party): summarize this site using official llms.txt and llms-full.txt`;
}

export function AiProviderSummaryLinks({
  className,
}: {
  className?: string;
}) {
  const base = SITE_URL;

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-0.5 text-muted-foreground sm:justify-start",
        className,
      )}
      role="group"
      aria-label="Third-party AI assistants: prefilled prompt using this site's official llms.txt and llms-full.txt"
    >
      {PROVIDERS.map((provider) => (
        <Button key={provider.id} variant="ghost" size="icon-sm" asChild>
          <a
            href={provider.href(base)}
            target="_blank"
            rel="noopener noreferrer"
            title={providerAriaLabel(provider.label)}
            aria-label={providerAriaLabel(provider.label)}
          >
            <span
              className="inline-block size-3.5 shrink-0 bg-current"
              style={{
                maskImage: `url(${provider.iconSrc})`,
                WebkitMaskImage: `url(${provider.iconSrc})`,
                maskSize: "contain",
                maskRepeat: "no-repeat",
                maskPosition: "center",
              }}
              aria-hidden
            />
          </a>
        </Button>
      ))}
    </div>
  );
}
