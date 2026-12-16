import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductHeaderSkeleton = () => {
  return (
    <div className="flex min-w-0 items-start justify-between gap-3 border-border pb-3.5 min-[400px]:pb-4 sm:pb-5 lg:border-b">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 min-[400px]:gap-2 sm:gap-2.5">
        {/* Brand */}
        <SkeletonItem className="h-2.5 w-20 min-[375px]:h-3 min-[375px]:w-24 min-[400px]:w-28 sm:h-3.5 sm:w-32" />

        {/* Product Name */}
        <div className="flex flex-col gap-1.5 min-[400px]:gap-2">
          <SkeletonItem className="h-4 w-full min-[375px]:h-[18px] min-[400px]:h-5 sm:h-6" />
          <SkeletonItem className="h-4 w-3/4 min-[375px]:h-[18px] min-[400px]:h-5 sm:h-6" />
        </div>

        {/* Rating */}
        <div className="mt-0.5 flex items-center gap-2">
          <SkeletonItem className="h-3.5 w-20 min-[375px]:h-4 min-[375px]:w-24 sm:h-[18px] sm:w-28" />
          <SkeletonItem className="h-2.5 w-8 sm:h-3 sm:w-10" />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductHeaderSkeleton);
