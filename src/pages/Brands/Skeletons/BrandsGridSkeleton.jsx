import React from "react";
import { Tags } from "lucide-react";

// Components
import BrandCardSkeleton from "./BrandCardSkeleton";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const BrandsGridSkeleton = ({ count = 18 }) => {
  return (
    <section className="w-full min-w-0">
      {/* Section Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <SkeletonItem className="h-4 w-36 min-[400px]:w-40 sm:h-5 sm:w-48" />

          <SkeletonItem className="mt-2 h-3 w-40 min-[400px]:w-44 sm:w-52" />
        </div>

        {/* Brands Count */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-bg-surface/70 px-2.5 py-1.5 min-[400px]:px-3 sm:py-2">
          <Tags className="mr-0.5 size-3 text-primary/50 sm:size-3.5" />

          <SkeletonItem className="h-3 w-4" />
          <SkeletonItem className="h-3 w-10" />
        </div>
      </div>

      {/* Brands Grid */}
      <div className="grid min-w-0 items-start gap-2.5 min-[400px]:grid-cols-2 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:gap-5 lg:grid-cols-6">
        {Array.from({ length: count }).map((_, index) => (
          <BrandCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

export default React.memo(BrandsGridSkeleton);
