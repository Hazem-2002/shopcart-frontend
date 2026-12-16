import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductInformationSkeleton = ({ hasVariants = true }) => {
  return (
    <div className="flex flex-col overflow-hidden">
      <div className="mt-1.5 lg:mt-5">
        {/* PRICE & STOCK */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
          {/* PRICE */}
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <SkeletonItem className="h-4 w-24 min-[375px]:h-5 min-[375px]:w-28 min-[400px]:h-6 min-[400px]:w-32 sm:h-7 sm:w-36 lg:h-7" />

            <SkeletonItem className="h-3 w-16 min-[400px]:h-3.5 min-[400px]:w-20 sm:h-4 sm:w-24" />

            <SkeletonItem className="h-4 w-10 rounded-md min-[400px]:h-5 min-[400px]:w-12 sm:h-6 sm:w-14" />
          </div>

          {/* STOCK STATUS */}
          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2 py-1">
            <SkeletonItem className="size-1.5 rounded-full" />
            <SkeletonItem className="h-2.5 w-12 min-[375px]:h-3 min-[375px]:w-14 sm:h-3.5 sm:w-16" />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-3 flex flex-col gap-2 sm:mt-4">
          <SkeletonItem className="h-3 w-full sm:h-3.5" />
          <SkeletonItem className="h-3 w-full sm:h-3.5" />
          <SkeletonItem className="h-3 w-3/4 sm:h-3.5" />
        </div>

        {/* VARIANTS */}
        {hasVariants && (
          <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4.5">
            {/* COLORS */}
            <div className="min-w-0">
              {/* Header */}
              <div className="mb-2.5 flex items-center justify-between gap-2 sm:mb-3">
                <SkeletonItem className="h-3.5 w-10 sm:h-4 sm:w-12" />
                <SkeletonItem className="h-5 w-16 rounded-md sm:h-6 sm:w-20" />
              </div>

              {/* Color Options */}
              <div className="flex min-w-0 flex-wrap justify-start gap-2 px-0.5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <SkeletonItem
                    key={index}
                    className="h-9 w-[76px] shrink-0 rounded-xl min-[400px]:h-9 min-[400px]:w-[88px] sm:h-10 sm:w-24"
                  />
                ))}
              </div>
            </div>

            {/* SIZES */}
            <div className="min-w-0">
              {/* Header */}
              <div className="mb-2.5 flex items-center justify-between gap-2 sm:mb-3">
                <SkeletonItem className="h-3.5 w-9 sm:h-4 sm:w-11" />
                <SkeletonItem className="h-5 w-12 rounded-md sm:h-6 sm:w-14" />
              </div>

              {/* Size Options */}
              <div className="flex min-w-0 flex-wrap justify-start gap-2 px-0.5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <SkeletonItem
                    key={index}
                    className="h-9 w-12 shrink-0 rounded-xl min-[400px]:h-9 min-[400px]:w-14 sm:h-10 sm:w-16"
                  />
                ))}
              </div>
            </div>

            {/* SELECTED VARIANT */}
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/60 p-2.5 min-[400px]:gap-2.5 sm:flex-nowrap sm:p-3">
              {/* Variant Information */}
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <SkeletonItem className="size-8 shrink-0 rounded-lg" />

                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <SkeletonItem className="h-2.5 w-16 min-[400px]:h-3 min-[400px]:w-20" />
                  <SkeletonItem className="h-3 w-24 min-[400px]:h-3.5 min-[400px]:w-32 sm:w-36" />
                </div>
              </div>

              {/* Availability */}
              <SkeletonItem className="h-7 w-24 shrink-0 rounded-lg min-[400px]:w-28" />
            </div>
          </div>
        )}

        {/* QUANTITY */}
        <div className="mt-6 flex min-w-0 flex-nowrap items-center justify-between gap-2 min-[400px]:gap-3 sm:mt-7">
          {/* Label */}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <SkeletonItem className="h-3.5 w-14 sm:h-4 sm:w-16" />
            <SkeletonItem className="h-2.5 w-32 min-[375px]:h-3 min-[375px]:w-36 min-[400px]:w-40 sm:h-3.5 sm:w-44" />
          </div>

          {/* Quantity Counter */}
          <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-border bg-surface shadow">
            <SkeletonItem className="size-8 rounded-none sm:size-9" />
            <div className="flex h-8 min-w-10 items-center justify-center border-x border-border px-1.5 min-[400px]:min-w-12 min-[400px]:px-2 sm:h-9 sm:min-w-14">
              <SkeletonItem className="h-3 w-3" />
            </div>
            <SkeletonItem className="size-8 rounded-none sm:size-9" />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex min-w-0 items-center gap-2 pb-1 min-[400px]:gap-2.5 sm:mt-7 sm:gap-3">
          {/* Add To Cart */}
          <SkeletonItem className="h-10 min-w-0 flex-1 rounded-lg sm:h-11" />

          {/* Wishlist */}
          <SkeletonItem className="size-10 shrink-0 rounded-full sm:size-11" />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductInformationSkeleton);
