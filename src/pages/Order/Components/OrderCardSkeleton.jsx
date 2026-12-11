import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const OrderProductSkeleton = () => (
  <div className="flex min-w-0 items-center gap-2.5 min-[375px]:gap-3 sm:gap-3.5">
    {/* PRODUCT IMAGE */}
    <SkeletonItem className="size-11 shrink-0 rounded-md min-[375px]:size-12 min-[400px]:size-14 sm:size-16 sm:rounded-lg" />

    {/* PRODUCT INFO */}
    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 self-stretch py-0.5">
      <SkeletonItem className="h-3 w-3/4 min-[375px]:h-3.5 min-[400px]:h-4 sm:h-4 sm:w-2/3" />

      <SkeletonItem className="h-2.5 w-1/2 sm:h-3" />

      <div className="flex items-center gap-1.5">
        <SkeletonItem className="h-2.5 w-8 sm:h-3 sm:w-10" />
        <SkeletonItem className="h-2.5 w-2 sm:h-3 sm:w-2" />
        <SkeletonItem className="h-2.5 w-12 min-[400px]:w-16 sm:h-3 sm:w-20" />
      </div>
    </div>

    {/* ITEM TOTAL */}
    <div className="flex shrink-0 flex-col items-end gap-2">
      <SkeletonItem className="h-3 w-14 min-[375px]:w-16 min-[400px]:h-3.5 min-[400px]:w-20 sm:h-4 sm:w-24" />
      <SkeletonItem className="h-2 w-10 min-[400px]:h-2.5 min-[400px]:w-12" />
    </div>
  </div>
);

const OrderCardSkeleton = () => {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border shadow sm:rounded-2xl">
      {/* TOP SECTION */}
      <div className="flex items-center justify-between gap-3 border-b border-border p-3 min-[375px]:p-3.5 min-[400px]:gap-3.5 min-[400px]:p-4 sm:gap-4 sm:p-5">
        {/* ORDER INFO */}
        <div className="min-w-0 space-y-2">
          {/* ORDER NUMBER & QUANTITY */}
          <div className="flex items-center gap-2">
            <SkeletonItem className="h-3.5 w-24 min-[375px]:h-4 min-[375px]:w-28 sm:h-5 sm:w-36" />
            <SkeletonItem className="size-1 rounded-full" />
            <SkeletonItem className="h-2.5 w-12 min-[375px]:h-3 min-[375px]:w-14 sm:h-3.5 sm:w-16" />
          </div>

          {/* ORDER DATE */}
          <div className="flex items-center gap-1.5">
            <SkeletonItem className="size-3 rounded-full min-[375px]:size-3.5 sm:size-4" />
            <SkeletonItem className="h-2.5 w-24 min-[375px]:h-3 min-[375px]:w-28 sm:h-3.5 sm:w-32" />
          </div>
        </div>

        {/* ORDER STATUS */}
        <SkeletonItem className="h-6 w-20 shrink-0 rounded-full min-[375px]:h-7 min-[375px]:w-24 sm:h-8 sm:w-28" />
      </div>

      {/* PRODUCTS SECTION */}
      <div className="space-y-3.5 p-3.5 min-[400px]:p-4 sm:space-y-4 sm:p-5">
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SkeletonItem className="size-3.5 rounded-sm min-[400px]:size-4" />
            <SkeletonItem className="h-3 w-20 min-[375px]:w-24 min-[400px]:h-3.5" />
          </div>

          <SkeletonItem className="h-6 w-16 rounded-full min-[400px]:w-20" />
        </div>

        {/* PRODUCTS */}
        <div className="space-y-4.5 px-1 sm:space-y-5">
          <OrderProductSkeleton />
          <OrderProductSkeleton />
        </div>

        {/* SHOW ALL BUTTON */}
        <SkeletonItem className="h-7.5 w-full rounded-lg sm:h-9" />
      </div>

      {/* ORDER SUMMARY */}
      <div className="flex items-center justify-between gap-3 border-t border-border bg-bg-surface/50 p-3 min-[375px]:p-3.5 min-[400px]:p-4 sm:gap-5 sm:p-5">
        {/* LARGE SCREENS */}
        <div className="hidden min-w-0 grow sm:grid sm:grid-cols-2 sm:items-center sm:gap-5 xl:gap-7">
          {/* PAYMENT DETAILS */}
          <div className="flex min-w-0 flex-col">
            {/* HEADER */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <SkeletonItem className="size-3.5 rounded-full" />
                <SkeletonItem className="h-3 w-24 min-[1280px]:w-28" />
              </div>

              <SkeletonItem className="h-5 w-16 rounded-full min-[1280px]:w-20" />
            </div>

            {/* PAYMENT METHOD */}
            <div className="mt-3 flex items-center gap-2.5">
              <SkeletonItem className="size-9 shrink-0 rounded-lg min-[1280px]:size-10" />

              <div className="flex min-w-0 grow flex-col gap-2">
                <SkeletonItem className="h-3 w-32 min-[1280px]:w-36" />
                <SkeletonItem className="h-2.5 w-24 min-[1280px]:w-28" />
              </div>
            </div>

            {/* TRANSACTION & DATE */}
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-2.5">
              <SkeletonItem className="h-2.5 w-20 min-[1280px]:w-24" />
              <SkeletonItem className="h-2.5 w-24 min-[1280px]:w-32" />
            </div>
          </div>

          {/* PRICE BREAKDOWN */}
          <div className="flex min-w-0 flex-col justify-center gap-3 border-l border-border pl-5 xl:pl-7">
            {/* TAX & SHIPPING */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <SkeletonItem className="h-3 w-8" />
                <SkeletonItem className="h-3 w-20" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <SkeletonItem className="h-3 w-14" />
                <SkeletonItem className="h-3 w-16" />
              </div>
            </div>

            {/* GRAND TOTAL */}
            <div className="flex items-center justify-between gap-3 border-t border-dashed border-border pt-2.5">
              <div className="flex flex-col gap-1.5">
                <SkeletonItem className="h-3 w-20" />
                <SkeletonItem className="h-2.5 w-32" />
              </div>

              <SkeletonItem className="h-5 w-24 min-[1280px]:h-6 min-[1280px]:w-28" />
            </div>
          </div>
        </div>

        {/* SMALL & MEDIUM SCREENS */}
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:hidden">
          {/* PAYMENT */}
          <div className="flex min-w-0 shrink-0 flex-col">
            <div className="flex items-center gap-1.5">
              <SkeletonItem className="size-3 rounded-full min-[400px]:size-3.5" />
              <SkeletonItem className="h-2.5 w-12 min-[375px]:h-3 min-[375px]:w-14" />
            </div>

            <div className="mt-2 flex items-center gap-1.5">
              <SkeletonItem className="h-3 w-9 min-[375px]:w-12" />
              <SkeletonItem className="h-4 w-14 rounded-full min-[375px]:w-16" />
            </div>

            <SkeletonItem className="mt-2 h-2.5 w-16 min-[375px]:w-20" />
          </div>

          {/* PRICE BREAKDOWN */}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 border-l border-border pl-3 min-[375px]:pl-4">
            {/* TAX & SHIPPING */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <SkeletonItem className="h-2.5 w-7 min-[375px]:h-3" />
                <SkeletonItem className="h-2.5 w-16 min-[375px]:h-3 min-[375px]:w-20" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <SkeletonItem className="h-2.5 w-12 min-[375px]:h-3" />
                <SkeletonItem className="h-2.5 w-14 min-[375px]:h-3 min-[375px]:w-16" />
              </div>
            </div>

            {/* GRAND TOTAL */}
            <div className="flex items-center justify-between gap-1.5 border-t border-dashed border-border pt-2">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <SkeletonItem className="h-2.5 w-16 min-[375px]:h-3 min-[375px]:w-20" />
                <SkeletonItem className="h-2 w-24 min-[375px]:w-28" />
              </div>

              <SkeletonItem className="h-3.5 w-16 min-[375px]:h-4 min-[375px]:w-20" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default React.memo(OrderCardSkeleton);
