import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductReviewFormSkeleton = () => {
  return (
    <form className="flex flex-col gap-2.5">
      {/* COMPOSER HEADER */}
      <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
        {/* USER AVATAR */}
        <div className="size-8 shrink-0 overflow-hidden rounded-full min-[375px]:size-9 sm:size-10">
          <SkeletonItem className="size-full rounded-full" />
        </div>

        {/* USER INFO */}
        <div className="flex min-w-0 flex-col gap-1 sm:gap-1.5">
          <SkeletonItem className="h-2.5 w-24 min-[375px]:h-3 min-[375px]:w-28 sm:h-4 sm:w-36" />

          <SkeletonItem className="h-2 w-40 max-w-full min-[375px]:h-2.5 min-[375px]:w-48 sm:h-3 sm:w-56" />
        </div>
      </div>

      {/* RATING SELECTOR */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <SkeletonItem
              key={index}
              className="size-[17px] rounded-sm min-[375px]:size-[19px] sm:size-[22px]"
            />
          ))}
        </div>

        <SkeletonItem className="h-2.5 w-7 rounded-full min-[375px]:h-3 min-[375px]:w-8 sm:h-3.5 sm:w-9" />
      </div>

      {/* COMMENT INPUT */}
      <div className="min-w-0">
        <SkeletonItem className="h-[72px] w-full rounded-lg sm:h-[76px]" />
      </div>

      {/* COMPOSER FOOTER */}
      <div className="mt-2 flex items-center justify-between gap-2 min-[375px]:gap-3">
        {/* CHARACTER COUNT */}
        <SkeletonItem className="h-2.5 w-12 rounded-full min-[375px]:h-3 min-[375px]:w-14 sm:h-3.5 sm:w-16" />

        {/* SUBMIT BUTTON */}
        <SkeletonItem className="h-8 w-28 rounded-lg min-[375px]:h-9 min-[375px]:w-32 sm:h-10 sm:w-36" />
      </div>
    </form>
  );
};

export default React.memo(ProductReviewFormSkeleton);
