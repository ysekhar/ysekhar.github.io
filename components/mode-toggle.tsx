"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

type ModeToggleProps = {
  className?: string;
  showTooltip?: boolean;
};

export function ModeToggle({ className, showTooltip = true }: ModeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  const helpText = isDark
    ? "Use a lighter appearance across the site."
    : "Use a darker appearance that is easier on the eyes in low light.";

  const toggleButton = (
    <Button
      variant="ghost"
      size="icon-sm"
      className={cn("relative shrink-0", className)}
      aria-label={label}
      disabled={!isClient}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun
        className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
        aria-hidden
      />
      <Moon
        className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
        aria-hidden
      />
    </Button>
  );

  if (!showTooltip) {
    return toggleButton;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{toggleButton}</TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={8}>
        <p className="font-medium">{label}</p>
        <p className="mt-1 text-background/80">{helpText}</p>
      </TooltipContent>
    </Tooltip>
  );
}
