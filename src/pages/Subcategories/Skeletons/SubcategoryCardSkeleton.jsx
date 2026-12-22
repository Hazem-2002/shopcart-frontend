import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const SubcategoryCardSkeleton = () => {
  return (
    <article className="relative flex min-h-[132px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3 shadow min-[375px]:min-h-[140px] min-[375px]:p-3.5 min-[400px]:rounded-2xl min-[400px]:p-4 sm:min-h-[155px] sm:p-5">
      {/* Top Row */}
      <div className="flex min-w-0 items-start justify-between gap-2">
        {/* Icon */}
        <SkeletonItem className="size-9 rounded-xl min-[400px]:size-10 sm:size-11" />

        {/* Arrow */}
        <SkeletonItem className="size-7 rounded-full min-[400px]:size-8" />
      </div>

      {/* Bottom Content */}
      <div className="mt-4 flex min-w-0 flex-col gap-1.5">
        {/* Category */}
        <div className="flex items-center gap-1.5">
          <SkeletonItem className="size-2.5 rounded-full" />
          <SkeletonItem className="h-2.5 w-16 min-[400px]:h-3 min-[400px]:w-20" />
        </div>

        {/* Subcategory Name */}
        <div className="flex flex-col gap-1.5">
          <SkeletonItem className="h-3.5 w-3/4 min-[375px]:h-4 sm:h-[18px]" />
          <SkeletonItem className="h-3.5 w-1/2 min-[375px]:h-4 sm:h-[18px]" />
        </div>
      </div>

      {/* Bottom Accent */}
      <SkeletonItem className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full min-[400px]:left-4 min-[400px]:right-4" />
    </article>
  );
};

export default React.memo(SubcategoryCardSkeleton);
