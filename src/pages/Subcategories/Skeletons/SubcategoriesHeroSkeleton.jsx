import React from "react";
import { Sparkles, Search } from "lucide-react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const SubcategoriesHeroSkeleton = () => {
  return (
    <section className="relative isolate w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg-surface px-3 py-5 shadow min-[360px]:px-3.5 min-[360px]:py-6 min-[400px]:px-4 sm:rounded-2xl sm:px-6 sm:py-8 lg:px-9 lg:py-9 xl:px-10 xl:py-10">
      {/* Decorative Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:30px_30px]" />

      <div className="relative z-10 min-w-0">
        {/* Eyebrow */}
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 min-[360px]:text-[10px] sm:mb-4 sm:gap-2 sm:px-3 sm:py-1.5">
          <Sparkles
            className="size-3 shrink-0 text-primary/50"
            strokeWidth={2}
          />
          <SkeletonItem className="h-2 w-24 min-[360px]:w-28 sm:h-2.5 sm:w-32" />
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-2">
          <SkeletonItem className="h-7 w-3/4 max-w-[230px] min-[360px]:h-[30px] min-[360px]:max-w-[260px] min-[400px]:h-8 min-[400px]:max-w-[290px] sm:h-10 sm:max-w-[380px] md:h-11 md:max-w-[420px] lg:h-12 lg:max-w-[460px] xl:h-[50px] xl:max-w-[490px]" />

          <SkeletonItem className="h-7 w-full max-w-[260px] min-[360px]:h-[30px] min-[360px]:max-w-[290px] min-[400px]:h-8 min-[400px]:max-w-[320px] sm:h-10 sm:max-w-[400px] md:h-11 md:max-w-[440px] lg:h-12 lg:max-w-[480px] xl:h-[50px] xl:max-w-[520px]" />
        </div>

        {/* Description */}
        <div className="mt-2 flex flex-col gap-1.5 sm:mt-3 sm:gap-2">
          <SkeletonItem className="h-2.5 w-full max-w-[340px] min-[360px]:h-3 min-[400px]:max-w-[390px] sm:h-3.5 sm:max-w-[480px] lg:h-4 lg:max-w-[540px]" />
          <SkeletonItem className="hidden h-3 w-3/4 max-w-[320px] sm:block sm:h-3.5 lg:h-4" />
        </div>

        {/* Search */}
        <div className="mt-4 w-full min-w-0 sm:mt-5">
          <div className="flex h-10 w-full min-w-0 items-center gap-3 rounded-lg border border-border bg-bg-card px-3 min-[400px]:h-11 sm:rounded-xl sm:px-4">
            <Search className="size-4 shrink-0 text-text-secondary/40" />
            <SkeletonItem className="h-3 w-40 max-w-full sm:h-3.5 sm:w-48" />
          </div>
        </div>

        {/* Subcategories Count */}
        <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5 sm:mt-4">
          <div className="inline-flex items-center gap-1">
            <SkeletonItem className="mr-1 size-1.5 rounded-full" />
            <SkeletonItem className="h-2.5 w-4 sm:h-3" />
            <SkeletonItem className="h-2.5 w-28 sm:h-3 sm:w-32" />
          </div>

          <span className="hidden text-text-secondary/40 min-[480px]:inline">
            ·
          </span>

          <SkeletonItem className="hidden h-3 w-48 min-[480px]:block sm:h-3.5" />
        </div>
      </div>
    </section>
  );
};

export default React.memo(SubcategoriesHeroSkeleton);
