import Link from "next/link";
import { Menu } from "lucide-react";

import { ModeToggle } from "@/components/mode-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE_NAV_ITEMS, SITE_PRIMARY_CTA } from "@/lib/site-nav";

const navLinkClassName =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function HomeNav() {
  return (
    <header
      id="globalheader"
      className="sticky top-0 z-50 h-16 w-full border-b border-[var(--home-fade-line)] bg-background/88 backdrop-blur-[10px]"
    >
      <nav id="globalnav" className="h-full" aria-label="Primary navigation">
        <div className="globalnav-content mx-auto flex h-full w-full max-w-[70rem] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="shrink-0 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-foreground/80 sm:text-lg"
            aria-label="Yogish Sekhar home"
          >
            Yogish Sekhar
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:block">
              <ModeToggle />
            </div>

            <div className="hidden lg:flex lg:items-center lg:gap-4">
              {SITE_NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className={navLinkClassName}>
                  {item.name}
                </Link>
              ))}
              <Button asChild size="sm">
                <a
                  href={SITE_PRIMARY_CTA.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {SITE_PRIMARY_CTA.name}
                </a>
              </Button>
            </div>

            <details className="home-nav-menu lg:hidden">
              <summary
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "home-nav-menu-trigger",
                )}
                aria-label="Open navigation menu"
              >
                <Menu className="size-4" aria-hidden />
              </summary>
              <div className="home-nav-panel">
                <div className="home-nav-links">
                  {SITE_NAV_ITEMS.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.name}
                    </Link>
                  ))}
                  <Button asChild size="sm">
                    <a
                      href={SITE_PRIMARY_CTA.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {SITE_PRIMARY_CTA.name}
                    </a>
                  </Button>
                </div>
                <div className="home-nav-menu-theme">
                  <span className="text-sm text-muted-foreground">Appearance</span>
                  <ModeToggle showTooltip={false} />
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>
    </header>
  );
}
