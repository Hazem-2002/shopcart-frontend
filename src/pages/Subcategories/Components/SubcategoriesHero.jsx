import React from "react";

// Icons
import { Sparkles } from "lucide-react";

// Components
import Input from "../../../components/UI/Input";

const SubcategoriesHero = ({
  subcategories = [],
  categoryName = "this category",
  search = "",
  onSearchChange,
}) => {
  return (
    <section className="relative isolate w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg-surface shadow px-3 py-5 min-[360px]:px-3.5 min-[360px]:py-6 min-[400px]:px-4 sm:rounded-2xl sm:px-6 sm:py-8 lg:px-9 lg:py-9 xl:px-10 xl:py-10">
      {/* Decorative Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:30px_30px]" />

      <div className="relative z-10 min-w-0">
        {/* Eyebrow */}
        <div className="mb-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-primary min-[360px]:text-[10px] sm:mb-4 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[11px]">
          <Sparkles className="size-3 shrink-0" strokeWidth={2} />
          <span className="truncate">EXPLORE COLLECTIONS</span>
        </div>

        {/* Heading */}
        <h1 className="break-words text-[23px] font-extrabold leading-[1.2] tracking-tight text-text-primary drop-shadow-md min-[360px]:text-[25px] min-[400px]:text-[27px] sm:text-[32px] sm:leading-[1.2] md:text-[35px] lg:text-[38px] xl:text-[40px]">
          Explore
          <span className="mt-0.5 block break-words text-primary sm:mt-1">
            {categoryName} Subcategories.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-2 break-words text-[10px] leading-[1.7] text-text-secondary min-[360px]:text-[11px] min-[400px]:text-xs sm:mt-3 sm:text-[13px] sm:leading-relaxed lg:text-sm">
          Explore all the collections within {categoryName} and discover exactly
          what you're looking for.
        </p>

        {/* Search */}
        <div className="mt-4 w-full min-w-0 sm:mt-5">
          <Input
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search for a subcategory..."
            search
            className="!h-10 !w-full !min-w-0 !rounded-lg min-[400px]:!h-11 sm:!rounded-xl"
          />
        </div>

        {/* Subcategories Count */}
        <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5 sm:mt-4">
          <span className="inline-flex items-center gap-1 text-[9px] font-medium text-text-secondary min-[360px]:text-[10px] sm:text-[11px]">
            <span className="mr-1 size-1.5 shrink-0 rounded-full bg-primary" />

            <span className="font-bold tabular-nums text-text-primary">
              {subcategories.length}
            </span>

            {subcategories.length === 1
              ? "subcategory available"
              : "subcategories available"}
          </span>

          <span className="hidden text-text-secondary/40 min-[480px]:inline">
            ·
          </span>

          <span className="hidden text-[10px] text-text-secondary min-[480px]:inline sm:text-[11px]">
            Find your next favorite collection
          </span>
        </div>
      </div>
    </section>
  );
};

export default React.memo(SubcategoriesHero);
