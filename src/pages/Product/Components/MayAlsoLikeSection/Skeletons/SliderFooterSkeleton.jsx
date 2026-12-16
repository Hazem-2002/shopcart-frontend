import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const SliderFooterSkeleton = () => {
  return (
    <div className="mt-4 mb-0.5 flex items-center gap-2.5 sm:gap-4">
      {/* Progress Bar */}
      <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-border/60 sm:h-1.5">
        <SkeletonItem className="h-full w-1/3 rounded-full" />
      </div>

      {/* Slide Counter */}
      <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border/70 bg-bg-surface px-2 py-1.5 shadow min-[480px]:gap-2 min-[480px]:px-2.5 sm:rounded-xl sm:px-3 sm:py-2">
        <SkeletonItem className="h-3 w-5 rounded sm:h-3.5 sm:w-6" />

        <span className="h-2.5 w-px bg-border sm:h-3" />

        <SkeletonItem className="h-2.5 w-4 rounded sm:h-3 sm:w-5" />
      </div>
    </div>
  );
};

export default React.memo(SliderFooterSkeleton);
