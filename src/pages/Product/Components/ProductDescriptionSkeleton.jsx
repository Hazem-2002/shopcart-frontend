import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductDescriptionSkeleton = () => {
  return (
    <section className="scroll-mt-20 border-t border-border/70 pt-5 min-[375px]:pt-6 sm:scroll-mt-24 sm:pt-10">
      {/* SECTION HEADER */}
      <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <SkeletonItem className="size-4 rounded sm:size-[22px]" />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-bg-hover sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <SkeletonItem className="h-2 w-24 min-[375px]:h-2.5 min-[375px]:w-28 sm:h-3 sm:w-36" />
          <SkeletonItem className="h-4 w-36 min-[375px]:h-5 min-[375px]:w-40 sm:mt-1 sm:h-6 sm:w-48" />
        </div>
      </div>

      {/* DESCRIPTION CONTENT */}
      <div className="relative overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3.5 shadow min-[375px]:p-4 min-[400px]:rounded-2xl min-[400px]:p-4 sm:rounded-3xl sm:p-6 lg:p-7">
        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-r-full bg-primary/70" />

        {/* Description */}
        <div className="flex flex-col gap-2 pl-1">
          <SkeletonItem className="h-2.5 w-full min-[375px]:h-3 sm:h-4" />
          <SkeletonItem className="h-2.5 w-full min-[375px]:h-3 sm:h-4" />
          <SkeletonItem className="h-2.5 w-[95%] min-[375px]:h-3 sm:h-4" />
          <SkeletonItem className="h-2.5 w-full min-[375px]:h-3 sm:h-4" />
          <SkeletonItem className="h-2.5 w-4/5 min-[375px]:h-3 sm:h-4" />
          <SkeletonItem className="h-2.5 w-[90%] min-[375px]:h-3 sm:h-4" />
        </div>

        {/* Bottom Accent */}
        <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 sm:mt-6 sm:pt-4">
          <SkeletonItem className="size-1.5 shrink-0 rounded-full" />
          <SkeletonItem className="h-2 w-24 min-[375px]:h-2.5 min-[375px]:w-28 sm:h-3 sm:w-32" />
        </div>
      </div>
    </section>
  );
};

export default React.memo(ProductDescriptionSkeleton);
