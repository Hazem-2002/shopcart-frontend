import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductSpecificationsSkeleton = () => {
  return (
    <section className="scroll-mt-20 border-t border-border/70 pt-5 min-[375px]:pt-6 sm:scroll-mt-24 sm:pt-10">
      {/* SECTION HEADER */}
      <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <SkeletonItem className="size-4 rounded min-[375px]:size-[18px] sm:size-[22px]" />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-bg-hover sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-col">
          <SkeletonItem className="h-2 w-20 min-[375px]:h-2.5 min-[375px]:w-24 sm:h-3 sm:w-32" />

          <SkeletonItem className="mt-1 h-4 w-28 min-[375px]:h-5 min-[375px]:w-32 sm:mt-1 sm:h-6 sm:w-40" />
        </div>
      </div>

      {/* SPECIFICATIONS CONTENT */}
      <div className="relative overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3.5 shadow min-[375px]:p-4 min-[400px]:rounded-2xl min-[400px]:p-4 sm:rounded-3xl sm:p-6 lg:p-7">
        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-r-full bg-primary/70" />

        {/* SPECIFICATIONS GRID */}
        <div className="grid min-w-0 grid-cols-1 gap-2 min-[375px]:gap-2.5 min-[400px]:gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-border/70 bg-bg-main/50 px-2.5 py-2.5 min-[375px]:gap-3 min-[375px]:rounded-xl min-[375px]:px-3 min-[375px]:py-3 min-[400px]:px-3.5 sm:px-4 sm:py-3.5"
            >
              {/* Label */}
              <SkeletonItem className="h-2.5 w-14 shrink-0 min-[375px]:h-3 min-[375px]:w-16 sm:h-3.5 sm:w-20" />

              {/* Value */}
              <SkeletonItem
                className={`h-3 min-[375px]:h-3.5 sm:h-4 ${
                  index % 3 === 0 ? "w-20" : index % 3 === 1 ? "w-16" : "w-24"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 min-[400px]:mt-4 sm:mt-6 sm:pt-4">
          <SkeletonItem className="size-1.5 shrink-0 rounded-full" />

          <SkeletonItem className="h-2 w-28 min-[375px]:h-2.5 min-[375px]:w-32 sm:h-3 sm:w-40" />
        </div>
      </div>
    </section>
  );
};

export default React.memo(ProductSpecificationsSkeleton);
