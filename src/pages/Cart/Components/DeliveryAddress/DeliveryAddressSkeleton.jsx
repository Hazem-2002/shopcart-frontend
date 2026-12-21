import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const DeliveryAddressSkeleton = () => {
  return (
    <aside className="flex min-w-0 flex-col rounded-xl border border-border bg-bg-card p-3 shadow min-[375px]:p-3.5 sm:p-4 lg:p-5">
      {/* Header */}
      <div className="mb-4 flex w-full items-center gap-2 sm:gap-2.5">
        <SkeletonItem className="size-8 shrink-0 rounded-lg min-[375px]:size-9 sm:size-10 sm:rounded-xl" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <SkeletonItem className="h-3.5 w-28 min-[375px]:h-4 min-[375px]:w-32 sm:h-5 sm:w-36" />
            <SkeletonItem className="h-3 w-12 min-[375px]:h-3.5 min-[375px]:w-14 sm:h-4 sm:w-16" />
          </div>

          <SkeletonItem className="mt-1 h-2.5 w-40 min-[375px]:h-3 min-[375px]:w-48 sm:w-52" />
        </div>
      </div>

      {/* Selected Address */}
      <div className="w-full min-w-0 rounded-xl border border-border bg-bg-main p-3 sm:p-3.5 lg:p-4">
        {/* Address Title */}
        <div className="mb-3 flex min-w-0 items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <SkeletonItem className="size-3.5 shrink-0 rounded-sm sm:size-4" />
            <SkeletonItem className="h-3.5 w-24 sm:h-4 sm:w-28" />
          </div>

          <SkeletonItem className="h-5 w-14 rounded-full sm:h-6 sm:w-16" />
        </div>

        {/* Recipient Info */}
        <div className="space-y-2.5">
          {/* Full Name */}
          <div className="flex min-w-0 items-start gap-2">
            <SkeletonItem className="mt-0.5 size-[13px] shrink-0 rounded-sm sm:size-[15px]" />
            <SkeletonItem className="h-3 w-32 sm:h-3.5 sm:w-40" />
          </div>

          {/* Phone */}
          <div className="flex min-w-0 items-start gap-2">
            <SkeletonItem className="mt-0.5 size-[13px] shrink-0 rounded-sm sm:size-[15px]" />
            <SkeletonItem className="h-3 w-28 sm:h-3.5 sm:w-32" />
          </div>

          {/* Address Details */}
          <div className="flex min-w-0 items-start gap-2">
            <SkeletonItem className="mt-0.5 size-[13px] shrink-0 rounded-sm sm:size-[15px]" />

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <SkeletonItem className="h-3 w-full sm:h-3.5" />
              <SkeletonItem className="h-3 w-4/5 sm:h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default React.memo(DeliveryAddressSkeleton);
