import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductReviewsHeaderSkeleton = () => {
  return (
    <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
      {/* ICON */}
      <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
        <SkeletonItem className="size-4 rounded-sm min-[375px]:size-[18px] sm:size-[22px]" />

        <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-primary sm:size-2.5" />
      </div>

      {/* CONTENT */}
      <div className="flex min-w-0 flex-col">
        {/* SUBTITLE */}
        <SkeletonItem className="h-2 w-20 rounded-full min-[375px]:h-2.5 min-[375px]:w-24 sm:h-3 sm:w-32" />

        {/* TITLE */}
        <SkeletonItem className="mt-1 h-3.5 w-28 min-[375px]:h-4 min-[375px]:w-32 sm:mt-1.5 sm:h-6 sm:w-40" />

        {/* REVIEWS COUNT */}
        <SkeletonItem className="mt-1 h-2 w-12 rounded-full min-[375px]:h-2.5 min-[375px]:w-14 sm:h-3 sm:w-16" />
      </div>
    </div>
  );
};

export default React.memo(ProductReviewsHeaderSkeleton);
