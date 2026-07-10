import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const blogCategoryBadgeClassName =
  "w-fit border-border/70 bg-muted/50 px-1.5 py-0 text-[0.6875rem] font-medium normal-case tracking-normal text-muted-foreground";

type BlogCategoryBadgeProps = {
  label: string;
  className?: string;
};

export function BlogCategoryBadge({ label, className }: BlogCategoryBadgeProps) {
  return (
    <Badge variant="outline" className={cn(blogCategoryBadgeClassName, className)}>
      {label}
    </Badge>
  );
}
