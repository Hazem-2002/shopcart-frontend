import React from "react";
import { Shapes } from "lucide-react";

// Skeletons
import CategoryCardSkeleton from "./CategoryCardSkeleton";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const CategoriesGridSkeleton = () => {
  return (
    <section className="w-full min-w-0">
      {/* Section Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <SkeletonItem className="h-4 w-32 min-[400px]:h-4 min-[400px]:w-36 sm:h-5 sm:w-44" />

          <SkeletonItem className="mt-2 h-3 w-40 min-[400px]:w-44 sm:w-52" />
        </div>

        {/* Categories Count */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-bg-surface/70 px-2.5 py-1.5 min-[400px]:px-3 sm:py-2">
          <Shapes className="mr-0.5 size-3 shrink-0 text-text-secondary/20 sm:size-3.5" />

          <SkeletonItem className="h-3 w-4" />

          <SkeletonItem className="h-3 w-12" />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid min-w-0 grid-cols-2 items-start gap-2.5 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5">
        {Array.from({ length: 8 }).map((_, index) => (
          <CategoryCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

export default React.memo(CategoriesGridSkeleton);
