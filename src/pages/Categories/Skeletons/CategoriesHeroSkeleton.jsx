import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const CategoriesHeroSkeleton = () => {
  return (
    <section className="relative isolate w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg-surface shadow px-3 py-5 min-[360px]:px-3.5 min-[360px]:py-6 min-[400px]:px-4 sm:rounded-2xl sm:px-6 sm:py-8 lg:px-9 lg:py-9 xl:px-10 xl:py-10">
      {/* Decorative Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:30px_30px]" />

      <div className="relative z-10 min-w-0">
        {/* Eyebrow */}
        <SkeletonItem className="mb-3 h-6 w-40 rounded-full min-[360px]:w-44 sm:mb-4 sm:h-7 sm:w-48" />

        {/* Heading */}
        <div className="flex flex-col gap-1 min-[360px]:gap-1.5 sm:gap-2">
          <SkeletonItem className="h-7 w-[85%] min-[360px]:h-8 min-[400px]:h-9 sm:h-10 sm:w-[65%] md:h-11 lg:h-12 xl:h-[50px]" />

          <SkeletonItem className="h-7 w-[70%] min-[360px]:h-8 min-[400px]:h-9 sm:h-10 sm:w-[50%] md:h-11 lg:h-12 xl:h-[50px]" />
        </div>

        {/* Description */}
        <div className="mt-2 flex flex-col gap-1.5 sm:mt-3 sm:gap-2">
          <SkeletonItem className="h-3 w-full min-[360px]:h-3.5 sm:h-4 sm:w-[85%] lg:w-[75%]" />
          <SkeletonItem className="h-3 w-[90%] min-[360px]:h-3.5 sm:h-4 sm:w-[70%] lg:w-[60%]" />
        </div>

        {/* Search */}
        <div className="mt-4 w-full min-w-0 sm:mt-5">
          <SkeletonItem className="h-10 w-full rounded-lg min-[400px]:h-11 sm:rounded-xl" />
        </div>

        {/* Categories Count */}
        <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5 sm:mt-4">
          <div className="inline-flex items-center gap-1.5">
            <SkeletonItem className="size-1.5 rounded-full" />
            <SkeletonItem className="h-3 w-5" />
            <SkeletonItem className="h-3 w-28" />
          </div>

          <SkeletonItem className="hidden h-3 w-1 min-[480px]:block" />

          <SkeletonItem className="hidden h-3 w-44 min-[480px]:block sm:w-52" />
        </div>
      </div>
    </section>
  );
};

export default React.memo(CategoriesHeroSkeleton);
