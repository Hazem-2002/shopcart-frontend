import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductReviewsSummarySkeleton = () => {
  return (
    <div className="mb-5 flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-bg-surface p-3 shadow min-[375px]:p-4 sm:mb-6 sm:gap-5 sm:rounded-2xl sm:p-5 lg:flex-row lg:items-center lg:gap-6">
      {/* AVERAGE RATING */}
      <div className="flex min-w-0 items-center justify-center gap-2.5 min-[375px]:gap-3 sm:gap-4 lg:w-[155px] lg:shrink-0 lg:flex-col lg:gap-2">
        {/* Rating Value & Stars */}
        <div className="flex shrink-0 flex-col items-center gap-1">
          <SkeletonItem className="h-7 w-12 rounded-md min-[375px]:h-9 min-[375px]:w-14 sm:h-11 sm:w-16" />

          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <SkeletonItem
                key={index}
                className="size-3 rounded-sm sm:size-3.5"
              />
            ))}
          </div>
        </div>

        {/* Reviews Count - Desktop */}
        <div className="hidden min-w-0 flex-col items-center gap-1 lg:flex">
          <SkeletonItem className="h-2.5 w-10 rounded-full" />
          <SkeletonItem className="h-3 w-20 rounded-full" />
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px w-full shrink-0 bg-border lg:h-24 lg:w-px" />

      {/* RATING BREAKDOWN */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {/* BREAKDOWN HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <SkeletonItem className="size-3.5 shrink-0 rounded-sm" />
            <SkeletonItem className="h-3 w-24 rounded-full sm:w-28" />
          </div>

          <SkeletonItem className="h-2.5 w-20 shrink-0 rounded-full sm:w-24" />
        </div>

        {/* RATING ROWS */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex min-w-0 items-center gap-2 sm:gap-2.5"
            >
              {/* STAR LEVEL */}
              <div className="flex w-8 shrink-0 items-center justify-end gap-1">
                <SkeletonItem className="h-2.5 w-2 rounded-sm sm:h-3" />
                <SkeletonItem className="size-[11px] shrink-0 rounded-sm sm:size-3" />
              </div>

              {/* PROGRESS BAR */}
              <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-bg-main sm:h-2">
                <SkeletonItem
                  className={`h-full rounded-full ${
                    [85, 65, 45, 30, 15][index]
                  }`}
                />
              </div>

              {/* REVIEW COUNT */}
              <div className="flex w-[62px] shrink-0 items-center justify-center gap-1">
                <SkeletonItem className="h-2.5 w-3 rounded-full sm:h-3" />
                <SkeletonItem className="h-2 w-7 rounded-full sm:h-2.5 sm:w-8" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TOTAL REVIEWS */}
      <div className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-bg-main/60 px-3 py-2 sm:rounded-xl sm:px-3.5 sm:py-2.5 lg:justify-start lg:px-3 lg:py-2">
        <SkeletonItem className="size-3.5 shrink-0 rounded-sm sm:size-4" />
        <SkeletonItem className="h-3 w-20 rounded-full sm:w-24" />
      </div>
    </div>
  );
};

export default React.memo(ProductReviewsSummarySkeleton);
