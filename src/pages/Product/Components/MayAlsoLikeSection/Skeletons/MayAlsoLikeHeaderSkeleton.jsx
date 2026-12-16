import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const MayAlsoLikeHeaderSkeleton = () => {
  return (
    <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
      {/* CONTENT */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <SkeletonItem className="size-4 rounded sm:size-[22px]" />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-bg-hover sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-col">
          <SkeletonItem className="h-2 w-16 min-[375px]:h-2.5 min-[375px]:w-20 sm:h-3 sm:w-24" />

          <SkeletonItem className="mt-1 h-4 w-32 min-[375px]:h-5 min-[375px]:w-36 sm:mt-1.5 sm:h-6 sm:w-48" />
        </div>
      </div>

      {/* NAVIGATION CONTROLS */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <SkeletonItem className="size-8 rounded-lg min-[400px]:size-9 sm:size-10 sm:rounded-xl" />

        <SkeletonItem className="size-8 rounded-lg min-[400px]:size-9 sm:size-10 sm:rounded-xl" />
      </div>
    </div>
  );
};

export default React.memo(MayAlsoLikeHeaderSkeleton);
