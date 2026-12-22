import React from "react";
import { Layers3 } from "lucide-react";

// Components
import SubcategoryCardSkeleton from "./SubcategoryCardSkeleton";

const SubcategoriesGridSkeleton = ({ count = 8 }) => {
  return (
    <section className="w-full min-w-0">
      {/* Section Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <SkeletonItem className="h-4 w-36 min-[400px]:w-40 sm:h-5 sm:w-48" />

          <SkeletonItem className="mt-2 h-3 w-44 min-[400px]:w-52 sm:w-60" />
        </div>

        {/* Subcategories Count */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-bg-surface/70 px-2.5 py-1.5 min-[400px]:px-3 sm:py-2">
          <Layers3 className="size-3 text-primary sm:size-3.5" />
          <SkeletonItem className="h-3 w-4" />
          <SkeletonItem className="h-3 w-16" />
        </div>
      </div>

      {/* Subcategories Grid */}
      <div className="grid min-w-0 items-start gap-2.5 min-[400px]:grid-cols-2 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5">
        {Array.from({ length: count }).map((_, index) => (
          <SubcategoryCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

// Skeleton Item
const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

export default React.memo(SubcategoriesGridSkeleton);
