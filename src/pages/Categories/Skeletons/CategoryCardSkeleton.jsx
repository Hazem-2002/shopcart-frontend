import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const CategoryCardSkeleton = () => {
  return (
    <article className="flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-bg-surface shadow min-[400px]:rounded-2xl sm:rounded-2xl">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-bg-card">
        <SkeletonItem className="size-full rounded-none" />
      </div>

      {/* Category Info */}
      <div className="flex min-h-10 min-w-0 items-center justify-between gap-2 px-2.5 py-2 min-[400px]:min-h-11 min-[400px]:px-3 sm:min-h-12 sm:px-3.5 lg:px-4">
        {/* Category Name */}
        <SkeletonItem className="h-3 w-3/4 max-w-28 min-[400px]:h-3.5 sm:h-4 sm:max-w-36" />

        {/* Arrow */}
        <SkeletonItem className="size-6 shrink-0 rounded-md min-[400px]:size-7 sm:rounded-lg" />
      </div>
    </article>
  );
};

export default React.memo(CategoryCardSkeleton);
