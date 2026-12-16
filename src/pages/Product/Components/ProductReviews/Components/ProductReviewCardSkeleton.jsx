import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductReviewCardSkeleton = () => {
  return (
    <article className="group min-w-0 border-b border-border/50 py-4 last:border-b-0 sm:py-5">
      {/* REVIEW CARD */}
      <div className="flex min-w-0 gap-2.5 min-[375px]:gap-3 sm:gap-3.5">
        {/* AVATAR */}
        <div className="relative size-9 shrink-0 overflow-hidden rounded-full min-[375px]:size-10 sm:size-11">
          <SkeletonItem className="size-full rounded-full" />
        </div>

        {/* REVIEW BODY */}
        <div className="min-w-0 grow">
          {/* HEADER */}
          <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
            {/* USER */}
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <SkeletonItem className="h-3 w-24 min-[375px]:h-3.5 min-[375px]:w-28 sm:h-4 sm:w-32" />

              {/* VERIFIED BADGE */}
              <SkeletonItem className="h-2.5 w-11 rounded-full min-[375px]:h-3 min-[375px]:w-12 sm:h-3.5 sm:w-14" />
            </div>

            {/* REVIEW ACTIONS */}
            <div className="absolute right-0 top-0 z-10 flex shrink-0 items-center gap-1">
              <SkeletonItem className="size-7 rounded-lg sm:size-8" />
              <SkeletonItem className="size-7 rounded-lg sm:size-8" />
            </div>
          </div>

          {/* DATE */}
          <div className="mt-1 flex items-center gap-1 min-[375px]:gap-1.5">
            <SkeletonItem className="size-2.5 rounded-full min-[375px]:size-[11px] sm:size-3" />
            <SkeletonItem className="h-2 w-16 min-[375px]:h-2.5 min-[375px]:w-20 sm:h-3 sm:w-24" />
          </div>

          {/* RATING & STARS */}
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <SkeletonItem
                  key={index}
                  className="size-3.5 rounded-sm sm:size-4"
                />
              ))}
            </div>

            <SkeletonItem className="h-2.5 w-6 rounded-full sm:h-3 sm:w-7" />
          </div>

          {/* COMMENT */}
          <div className="mt-2.5 rounded-xl border border-border/70 bg-bg-main/60 px-2.5 py-2 min-[375px]:rounded-[14px] min-[375px]:px-3 min-[375px]:py-2.5 sm:mt-3 sm:rounded-2xl sm:px-3.5 sm:py-3">
            <div className="flex flex-col gap-1.5 sm:gap-2">
              <SkeletonItem className="h-2.5 w-full sm:h-3" />
              <SkeletonItem className="h-2.5 w-[90%] sm:h-3" />
              <SkeletonItem className="h-2.5 w-[65%] sm:h-3" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default React.memo(ProductReviewCardSkeleton);
