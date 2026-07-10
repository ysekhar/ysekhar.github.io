"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, RefreshCcw } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  buildBlogArchiveHref,
  getBlogCategoryOptions,
  getBlogMonthOptions,
  getBlogYearOptions,
  hasActiveBlogArchiveFilters,
  type BlogArchiveFilterState,
} from "@/lib/blog-archive";
import { cn } from "@/lib/utils";
import { WRITINGS_PATH } from "@/lib/site";

const FILTER_TRIGGER_CLASS = cn(
  buttonVariants({ variant: "outline", size: "sm" }),
  "h-9 shrink-0 rounded-full px-3 text-muted-foreground hover:text-foreground",
);

type BlogArchiveFiltersProps = {
  filters: BlogArchiveFilterState;
};

type FilterDropdownId = "year" | "month" | "type";

type FilterDropdownProps = {
  id: FilterDropdownId;
  activeLabel: string;
  isActive: boolean;
  isOpen: boolean;
  onToggle: (id: FilterDropdownId) => void;
  onClose: () => void;
  resetHref: string;
  resetLabel: string;
  children: ReactNode;
};

function FilterDropdown({
  id,
  activeLabel,
  isActive,
  isOpen,
  onToggle,
  onClose,
  resetHref,
  resetLabel,
  children,
}: FilterDropdownProps) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => onToggle(id)}
        className={cn(
          FILTER_TRIGGER_CLASS,
          isActive && "text-foreground",
          isOpen && "text-foreground",
        )}
      >
        <span className="max-w-[12rem] truncate sm:max-w-none">{activeLabel}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {isOpen ? (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+0.5rem)] z-20 min-w-56 rounded-xl border border-border bg-background p-1 shadow-lg"
        >
          <Link
            href={resetHref}
            onClick={onClose}
            className="block rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
          >
            {resetLabel}
          </Link>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function BlogArchiveFilters({ filters }: BlogArchiveFiltersProps) {
  const [openDropdown, setOpenDropdown] = useState<FilterDropdownId | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  const categories = getBlogCategoryOptions();
  const years = getBlogYearOptions();
  const months = getBlogMonthOptions(filters.year);

  const activeCategoryTitle =
    categories.find((category) => category.slug === filters.category)?.title ??
    "All types";

  const activeYearLabel = filters.year ?? "All years";
  const activeMonthLabel =
    months.find((month) => month.value === filters.month)?.label ??
    "All months";

  const hasActiveFilters = hasActiveBlogArchiveFilters(filters);

  const handleToggle = (id: FilterDropdownId) => {
    setOpenDropdown((current) => (current === id ? null : id));
  };

  const handleClose = () => {
    setOpenDropdown(null);
  };

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!filtersRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  return (
    <nav
      className="sticky top-16 z-10 mt-4 mb-8 flex w-full flex-col flex-wrap items-stretch gap-4 bg-transparent md:flex-row md:items-center md:justify-between"
      aria-label="Filter archive by category, year, and month"
    >
      <div
        ref={filtersRef}
        className="flex flex-wrap items-center gap-2 sm:gap-3"
      >
        <FilterDropdown
          id="year"
          activeLabel={activeYearLabel}
          isActive={filters.year !== null}
          isOpen={openDropdown === "year"}
          onToggle={handleToggle}
          onClose={handleClose}
          resetHref={buildBlogArchiveHref({
            category: filters.category,
            month: filters.month,
          })}
          resetLabel="All years"
        >
          {years.map((year) => (
            <Link
              key={year.value}
              href={buildBlogArchiveHref({
                ...filters,
                year: year.value,
                month:
                  filters.month &&
                  !getBlogMonthOptions(year.value).some(
                    (month) => month.value === filters.month,
                  )
                    ? null
                    : filters.month,
              })}
              onClick={handleClose}
              className="block rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              {year.label}
            </Link>
          ))}
        </FilterDropdown>

        <FilterDropdown
          id="month"
          activeLabel={activeMonthLabel}
          isActive={filters.month !== null}
          isOpen={openDropdown === "month"}
          onToggle={handleToggle}
          onClose={handleClose}
          resetHref={buildBlogArchiveHref({
            category: filters.category,
            year: filters.year,
          })}
          resetLabel="All months"
        >
          {months.map((month) => (
            <Link
              key={month.value}
              href={buildBlogArchiveHref({
                ...filters,
                month: month.value,
              })}
              onClick={handleClose}
              className="block rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              {month.label}
            </Link>
          ))}
        </FilterDropdown>

        <FilterDropdown
          id="type"
          activeLabel={activeCategoryTitle}
          isActive={filters.category !== null}
          isOpen={openDropdown === "type"}
          onToggle={handleToggle}
          onClose={handleClose}
          resetHref={buildBlogArchiveHref({
            year: filters.year,
            month: filters.month,
          })}
          resetLabel="All types"
        >
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={buildBlogArchiveHref({
                ...filters,
                category: category.slug,
              })}
              onClick={handleClose}
              className="block rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              {category.title}
            </Link>
          ))}
        </FilterDropdown>
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="h-9 shrink-0 self-start text-muted-foreground hover:text-foreground md:self-auto"
        disabled={!hasActiveFilters}
        asChild={hasActiveFilters}
      >
        {hasActiveFilters ? (
          <Link href={WRITINGS_PATH}>
            <RefreshCcw className="size-4" />
            <span className="hidden sm:inline">Clear</span>
          </Link>
        ) : (
          <>
            <RefreshCcw className="size-4" />
            <span className="hidden sm:inline">Clear</span>
          </>
        )}
      </Button>
    </nav>
  );
}
