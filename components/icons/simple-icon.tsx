import type { SimpleIcon as SimpleIconData } from "simple-icons";

import { cn } from "@/lib/utils";

type SimpleIconProps = {
  icon: SimpleIconData;
  title?: string;
  className?: string;
  size?: number;
  color?: "brand" | "current";
};

export function SimpleIcon({
  icon,
  title,
  className,
  size = 16,
  color = "current",
}: SimpleIconProps) {
  const label = title ?? icon.title;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      className={cn("shrink-0", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {label ? <title>{label}</title> : null}
      <path
        d={icon.path}
        fill={color === "brand" ? `#${icon.hex}` : "currentColor"}
      />
    </svg>
  );
}
