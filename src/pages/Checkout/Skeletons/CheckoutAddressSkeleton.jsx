import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const CheckoutAddressSkeleton = () => {
  return (
    <section className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg-card shadow">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-bg-surface px-3 py-2.5 min-[375px]:px-3.5 min-[400px]:px-4 min-[400px]:py-3 sm:px-5 sm:py-3.5">
        <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
          {/* Icon */}
          <SkeletonItem className="size-7 shrink-0 rounded-md min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9" />

          {/* Title & Description */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <SkeletonItem className="h-3 w-24 min-[375px]:h-3.5 min-[375px]:w-28 sm:h-4 sm:w-32" />
            <SkeletonItem className="h-2 w-32 min-[375px]:h-2.5 min-[375px]:w-36 sm:h-3 sm:w-44" />
          </div>
        </div>

        {/* Change Button */}
        <SkeletonItem className="h-6 w-12 shrink-0 rounded-md min-[375px]:h-7 min-[375px]:w-14 min-[400px]:rounded-lg sm:h-7 sm:w-16" />
      </div>

      {/* Address Content */}
      <div className="space-y-3 px-3 py-3 min-[375px]:space-y-3.5 min-[375px]:px-3.5 min-[400px]:px-4 sm:space-y-4 sm:px-5 sm:py-4">
        {/* Recipient Information */}
        <div className="flex min-w-0 items-start gap-2 min-[375px]:gap-2.5 sm:gap-3">
          {/* User Icon */}
          <SkeletonItem className="size-7 shrink-0 rounded-md min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9" />

          <div className="min-w-0 flex-1 pt-0.5">
            {/* Name & Badges */}
            <div className="flex flex-wrap items-center gap-1.5">
              <SkeletonItem className="h-3 w-24 min-[375px]:h-3.5 min-[375px]:w-28 sm:h-4 sm:w-32" />
              <SkeletonItem className="h-4 w-12 rounded-md min-[375px]:h-4 min-[375px]:w-14 sm:h-5 sm:w-16" />
              <SkeletonItem className="h-4 w-11 rounded-md min-[375px]:h-4 min-[375px]:w-12 sm:h-5 sm:w-14" />
            </div>

            {/* Phone Number */}
            <div className="mt-1.5 flex items-center gap-1.5">
              <SkeletonItem className="size-2.5 shrink-0 rounded-full min-[375px]:size-3 sm:size-3.5" />
              <SkeletonItem className="h-2.5 w-24 min-[375px]:h-3 min-[375px]:w-28 sm:h-3 sm:w-32" />
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="flex min-w-0 items-start gap-2 border-t border-border pt-3 min-[375px]:gap-2.5 min-[375px]:pt-3.5 sm:gap-3 sm:pt-4">
          {/* Location Icon */}
          <SkeletonItem className="size-7 shrink-0 rounded-md min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9" />

          {/* Address Details */}
          <div className="min-w-0 flex-1 space-y-1.5 pt-0.5 min-[375px]:space-y-2">
            <SkeletonItem className="h-2.5 w-full max-w-64 min-[375px]:h-3 sm:h-3" />
            <SkeletonItem className="h-2.5 w-4/5 max-w-52 min-[375px]:h-3 sm:h-3" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(CheckoutAddressSkeleton);
