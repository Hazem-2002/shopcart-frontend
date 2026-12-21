import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const OrderSummarySkeleton = () => {
  return (
    <aside className="flex min-w-0 flex-col rounded-xl border border-border bg-bg-card p-3 shadow min-[375px]:p-3.5 sm:p-4 lg:p-5">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-2 min-[375px]:mb-3.5 sm:mb-4">
        <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
          <SkeletonItem className="size-7 shrink-0 rounded-full min-[375px]:size-8 sm:size-9" />
          <SkeletonItem className="h-3.5 w-24 min-[375px]:w-28 sm:h-4 sm:w-32" />
        </div>

        <SkeletonItem className="h-5 w-12 rounded-full min-[375px]:w-14 sm:h-6 sm:w-16" />
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
        </div>

        {/* Discount */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <SkeletonItem className="size-3 shrink-0" />
            <SkeletonItem className="h-3 w-14 sm:h-3.5 sm:w-16" />
            <SkeletonItem className="h-4 w-12 rounded-full" />
          </div>

          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <SkeletonItem className="size-3.5 shrink-0" />
            <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
          </div>

          <SkeletonItem className="h-3 w-14 sm:h-3.5 sm:w-16" />
        </div>

        {/* Tax */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-24 sm:h-3.5 sm:w-28" />
          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
        </div>
      </div>

      {/* Coupon */}
      <div className="my-4 border-y border-border">
        <div className="flex w-full items-center justify-between gap-2 py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <SkeletonItem className="size-3.5 shrink-0 min-[375px]:size-[15px] sm:size-4" />
            <SkeletonItem className="h-3 w-28 min-[375px]:w-32 sm:h-3.5 sm:w-36" />
          </div>

          <SkeletonItem className="size-3.5 shrink-0 min-[375px]:size-[15px] sm:size-4" />
        </div>
      </div>

      {/* Total */}
      <div className="space-y-1.5 min-[375px]:space-y-2">
        <div className="flex items-center justify-between gap-2.5">
          <SkeletonItem className="h-3.5 w-24 min-[375px]:h-4 sm:w-28" />
          <SkeletonItem className="h-5 w-20 min-[375px]:h-5 sm:h-6 sm:w-24" />
        </div>

        <SkeletonItem className="h-2.5 w-44 min-[375px]:h-3 min-[375px]:w-48 sm:w-52" />
      </div>

      {/* Place Order */}
      <div className="mt-4 flex flex-col items-center gap-2.5 min-[375px]:mt-5 min-[375px]:gap-3 sm:mt-6 sm:gap-3.5">
        <SkeletonItem className="h-10 w-full rounded-lg sm:h-11" />

        {/* Security */}
        <div className="flex items-center justify-center gap-1.5">
          <SkeletonItem className="size-3 shrink-0 rounded-sm" />
          <SkeletonItem className="h-2.5 w-32 min-[375px]:h-3 min-[375px]:w-36" />
        </div>
      </div>
    </aside>
  );
};

export default React.memo(OrderSummarySkeleton);
