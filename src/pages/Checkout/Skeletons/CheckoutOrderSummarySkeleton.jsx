import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

// Order Summary Header Skeleton
const OrderSummaryHeaderSkeleton = () => {
  return (
    <div className="flex min-w-0 items-center justify-between gap-2.5 border-b border-border bg-bg-surface px-3.5 py-3.5 min-[375px]:px-4 min-[400px]:py-4 sm:px-5 sm:py-[18px] lg:px-6">
      {/* Heading */}
      <div className="flex min-w-0 grow items-center gap-2.5 sm:gap-3">
        {/* Icon */}
        <SkeletonItem className="size-9 shrink-0 rounded-xl min-[400px]:size-10 sm:rounded-[13px]" />

        {/* Title & Description */}
        <div className="min-w-0 grow">
          <div className="flex w-full items-center gap-2 min-[375px]:gap-2.5">
            <SkeletonItem className="h-3.5 w-24 min-[375px]:h-4 min-[375px]:w-28 sm:h-4 sm:w-32" />

            {/* Items Badge */}
            <SkeletonItem className="h-6 w-12 shrink-0 rounded-full min-[375px]:w-14 sm:h-7 sm:w-16" />
          </div>

          <SkeletonItem className="mt-1 h-2.5 w-36 max-w-full min-[375px]:h-3 sm:w-44" />
        </div>
      </div>

      {/* Order Indicator */}
      <div className="max-xs:hidden flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-bg-card px-2 py-1.5 min-[375px]:px-2.5 sm:gap-2 sm:px-3">
        <SkeletonItem className="size-1.5 rounded-full sm:size-2" />
        <SkeletonItem className="h-2.5 w-12 min-[375px]:w-14 sm:h-3 sm:w-16" />
      </div>
    </div>
  );
};

// Product Card Skeleton
const CheckoutProductCardSkeleton = () => {
  return (
    <article className="flex min-w-0 gap-3 border-b border-border py-3.5 min-[400px]:gap-3.5 min-[400px]:py-4 sm:gap-4 sm:py-5 last:border-0">
      {/* Product Image */}
      <div className="relative flex aspect-square size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white ring-2 ring-primary/15 ring-offset-2 ring-offset-bg-surface min-[400px]:size-[84px] sm:size-24">
        <SkeletonItem className="size-[75%] rounded-lg" />
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 grow flex-col justify-between gap-2">
        {/* Name & SKU */}
        <div className="min-w-0">
          {/* Product Name */}
          <div className="flex flex-col gap-1.5">
            <SkeletonItem className="h-3 w-full max-w-52 min-[400px]:h-3.5 sm:h-4" />
            <SkeletonItem className="h-3 w-3/4 max-w-40 min-[400px]:h-3.5 sm:h-4" />
          </div>

          {/* SKU */}
          <SkeletonItem className="mt-2 h-2 w-20 min-[400px]:h-2.5 min-[400px]:w-24 sm:h-3 sm:w-28" />

          {/* Variant Details */}
          <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
            {/* Color */}
            <div className="flex items-center gap-1.5">
              <SkeletonItem className="size-2.5 shrink-0 rounded-full sm:size-3" />
              <SkeletonItem className="h-2.5 w-12 min-[400px]:w-14 sm:h-3 sm:w-16" />
            </div>

            {/* Size */}
            <div className="flex items-center gap-1">
              <SkeletonItem className="h-2.5 w-6 sm:h-3 sm:w-7" />
              <SkeletonItem className="h-2.5 w-5 sm:h-3 sm:w-6" />
            </div>
          </div>
        </div>

        {/* Price & Quantity */}
        <div className="min-w-0">
          {/* Unit Price & Quantity */}
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <SkeletonItem className="h-3 w-14 min-[400px]:h-3.5 min-[400px]:w-16 sm:h-4 sm:w-20" />
              <SkeletonItem className="h-2.5 w-10 min-[400px]:h-3 min-[400px]:w-12" />
            </div>

            <SkeletonItem className="h-2.5 w-10 shrink-0 min-[400px]:h-3 min-[400px]:w-12" />
          </div>

          {/* Total Price */}
          <div className="mt-1 flex justify-end">
            <SkeletonItem className="h-3.5 w-16 min-[400px]:h-4 min-[400px]:w-20 sm:h-5 sm:w-24" />
          </div>
        </div>
      </div>
    </article>
  );
};

// Price Summary Skeleton
const CheckoutPriceSummarySkeleton = () => {
  return (
    <div className="border-t border-border bg-bg-surface/25 px-3 py-4 min-[375px]:px-3.5 sm:px-4 sm:py-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3 min-[375px]:mb-4 sm:pb-3.5">
        <div className="flex items-center gap-2">
          {/* Icon */}
          <SkeletonItem className="size-7 rounded-lg sm:size-8" />

          {/* Title & Description */}
          <div className="flex flex-col gap-1">
            <SkeletonItem className="h-3 w-20 min-[375px]:h-3.5 min-[375px]:w-24 sm:h-4 sm:w-28" />
            <SkeletonItem className="h-2.5 w-32 sm:h-3 sm:w-36" />
          </div>
        </div>

        {/* Items Badge */}
        <SkeletonItem className="h-5 w-14 rounded-full sm:h-6 sm:w-16" />
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-14 sm:h-3.5 sm:w-16" />
          <SkeletonItem className="h-3 w-20 sm:h-3.5 sm:w-24" />
        </div>

        {/* Discount */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
          <SkeletonItem className="h-3 w-20 sm:h-3.5 sm:w-24" />
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-16 sm:h-3.5 sm:w-20" />
          <SkeletonItem className="h-3 w-14 sm:h-3.5 sm:w-16" />
        </div>

        {/* Tax */}
        <div className="flex items-center justify-between gap-3">
          <SkeletonItem className="h-3 w-20 sm:h-3.5 sm:w-24" />
          <SkeletonItem className="h-3 w-20 sm:h-3.5 sm:w-24" />
        </div>
      </div>

      {/* Total */}
      <div className="mt-4 border-t border-dashed border-border pt-3 min-[375px]:pt-4">
        <div className="flex items-center justify-between gap-2.5">
          <SkeletonItem className="h-3.5 w-20 min-[375px]:h-4 min-[375px]:w-24 sm:h-4 sm:w-28" />
          <SkeletonItem className="h-4 w-24 min-[375px]:h-5 min-[375px]:w-28 sm:h-6 sm:w-32" />
        </div>

        <SkeletonItem className="mt-2 h-2.5 w-48 max-w-full min-[375px]:h-3 sm:w-56" />
      </div>
    </div>
  );
};

// Main Skeleton
const CheckoutOrderSummarySkeleton = ({ itemsCount = 2 }) => {
  return (
    <aside className="order-1 min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card shadow lg:sticky lg:top-26 lg:order-2">
      {/* Header */}
      <OrderSummaryHeaderSkeleton />

      {/* Products */}
      <div className="divide-y divide-border px-4 min-[400px]:px-5 sm:px-6">
        {Array.from({ length: itemsCount }).map((_, index) => (
          <CheckoutProductCardSkeleton key={index} />
        ))}
      </div>

      {/* Price Summary */}
      <CheckoutPriceSummarySkeleton />
    </aside>
  );
};

export default React.memo(CheckoutOrderSummarySkeleton);
