import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const FeaturedCategorySkeleton = () => {
  return (
    <section className="w-full min-w-0">
      {/* Section Heading */}
      <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-2.5 lg:mb-5">
        <SkeletonItem className="size-7 shrink-0 rounded-lg min-[400px]:size-8 sm:size-9 sm:rounded-xl" />

        <div className="flex min-w-0 flex-col gap-1">
          <SkeletonItem className="h-3 w-28 min-[400px]:h-3.5 min-[400px]:w-36 sm:h-4 sm:w-40" />

          <SkeletonItem className="h-2 w-36 min-[400px]:h-2.5 min-[400px]:w-40 sm:h-3 sm:w-48" />
        </div>
      </div>

      {/* Featured Card */}
      <article className="relative block w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card min-[400px]:rounded-3xl sm:rounded-4xl">
        {/* Image */}
        <div className="relative h-[150px] overflow-hidden bg-bg-surface min-[360px]:h-[165px] min-[400px]:h-[180px] min-[480px]:h-[195px] sm:h-[220px] md:h-[240px] lg:h-[260px] xl:h-[280px] 2xl:h-[300px]">
          <SkeletonItem className="size-full rounded-none" />

          {/* Image Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="flex h-full w-full min-w-0 flex-col items-start justify-around p-3 min-[360px]:p-3.5 min-[400px]:p-4 sm:p-6 md:p-7 lg:p-8 xl:p-9">
            <SkeletonItem className="h-2 w-28 min-[360px]:h-2.5 min-[400px]:w-36 sm:h-3 sm:w-44" />

            <div className="w-full space-y-2">
              <SkeletonItem className="h-5 w-3/5 min-[360px]:h-6 min-[400px]:h-7 min-[480px]:h-8 sm:h-9 lg:h-11 xl:h-12" />
              <SkeletonItem className="h-5 w-2/5 min-[360px]:h-6 min-[400px]:h-7 min-[480px]:h-8 sm:h-9 lg:h-11 xl:h-12" />
            </div>

            <SkeletonItem className="h-8 w-32 rounded-lg min-[400px]:h-9 min-[400px]:w-36 sm:h-10 sm:w-40" />
          </div>
        </div>
      </article>
    </section>
  );
};

export default React.memo(FeaturedCategorySkeleton);
