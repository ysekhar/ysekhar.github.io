import { SimpleIcon } from "@/components/icons/simple-icon";
import { Button } from "@/components/ui/button";
import { SOCIAL } from "@/lib/content";
import {
  getSimpleSocialIcon,
  type SimpleSocialIconKey,
} from "@/lib/icons/simple";
import { cn } from "@/lib/utils";

type FooterSocialLink =
  | {
      id: string;
      href: string;
      label: string;
      kind: "mask";
      iconSrc: string;
    }
  | {
      id: string;
      href: string;
      label: string;
      kind: "simple";
      iconKey: SimpleSocialIconKey;
    };

const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  {
    id: "linkedin",
    href: SOCIAL.linkedin,
    label: "LinkedIn",
    kind: "mask",
    iconSrc: "/brand/social/linkedin.svg",
  },
  {
    id: "github",
    href: SOCIAL.github,
    label: "GitHub",
    kind: "simple",
    iconKey: "github",
  },
  {
    id: "youtube",
    href: SOCIAL.youtube,
    label: "YouTube",
    kind: "simple",
    iconKey: "youtube",
  },
];

function MaskSocialIcon({ iconSrc, label }: { iconSrc: string; label: string }) {
  return (
    <span
      className="inline-block size-4 shrink-0 bg-current"
      style={{
        maskImage: `url(${iconSrc})`,
        WebkitMaskImage: `url(${iconSrc})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
      aria-hidden
      title={label}
    />
  );
}

export function FooterSocialLinks({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-0.5 text-muted-foreground sm:justify-end",
        className,
      )}
      role="group"
      aria-label="Social profiles"
    >
      {FOOTER_SOCIAL_LINKS.map((link) => (
        <Button key={link.id} variant="ghost" size="icon-sm" asChild>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            {link.kind === "mask" ? (
              <MaskSocialIcon iconSrc={link.iconSrc} label={link.label} />
            ) : (
              <SimpleIcon
                icon={getSimpleSocialIcon(link.iconKey)}
                size={16}
                title={link.label}
              />
            )}
          </a>
        </Button>
      ))}
    </div>
  );
}
