import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const CartItemSkeleton = () => {
  return (
    <article className="min-w-0 rounded-lg border border-border bg-bg-surface p-3 shadow min-[400px]:p-3.5 sm:rounded-xl sm:p-4">
      {/* Product Information */}
      <div className="flex min-w-0 gap-2.5 min-[400px]:gap-3 sm:gap-4">
        {/* Product Image */}
        <div className="flex aspect-square w-[76px] shrink-0 items-center justify-center rounded-lg border border-border bg-bg-card min-[360px]:w-[88px] min-[400px]:w-[100px] sm:w-28">
          <SkeletonItem className="size-[85%] rounded-lg" />
        </div>

        {/* Product Details */}
        <div className="flex min-w-0 grow flex-col">
          {/* Title & Remove */}
          <div className="flex min-w-0 items-start gap-2">
            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonItem className="h-3.5 w-[90%] min-[400px]:h-4 sm:h-5" />
              <SkeletonItem className="h-2.5 w-1/2" />
            </div>

            <SkeletonItem className="size-7 shrink-0 rounded-full min-[400px]:size-8" />
          </div>

          {/* Variant Details */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <SkeletonItem className="size-2.5 rounded-full sm:size-3" />
              <SkeletonItem className="h-3 w-14" />
            </div>

            <div className="flex items-center gap-1">
              <SkeletonItem className="h-3 w-7" />
              <SkeletonItem className="h-3 w-5" />
            </div>
          </div>

          {/* Price */}
          <div className="mt-auto space-y-1.5 pt-2">
            <div className="flex items-center gap-2">
              <SkeletonItem className="h-4 w-24 min-[400px]:h-5 sm:w-28" />
              <SkeletonItem className="h-3 w-16" />
            </div>

            <SkeletonItem className="h-2.5 w-20" />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-border/80 min-[400px]:my-3.5" />

      {/* Quantity & Total */}
      <div className="-mt-1 flex min-w-0 items-end justify-between gap-2 min-[400px]:gap-3">
        {/* Quantity Controls */}
        <div className="min-w-0">
          <SkeletonItem className="mb-1.5 h-3 w-14" />

          <div className="flex h-8 w-24 items-center justify-between overflow-hidden rounded-lg border border-border px-1">
            <SkeletonItem className="size-5" />
            <SkeletonItem className="h-3 w-4" />
            <SkeletonItem className="size-5" />
          </div>
        </div>

        {/* Item Total */}
        <div className="flex min-w-0 flex-col items-end">
          <SkeletonItem className="mb-1.5 h-3 w-16" />
          <SkeletonItem className="h-4 w-24 min-[400px]:h-5 sm:w-28" />
        </div>
      </div>
    </article>
  );
};

export default React.memo(CartItemSkeleton);
