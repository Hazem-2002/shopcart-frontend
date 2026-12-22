import React from "react";
import { Sparkles } from "lucide-react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md ${className}`} />
);

const FeaturedCategorySkeleton = () => {
  return (
    <section className="w-full min-w-0">
      {/* Section Heading */}
      <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-2.5 lg:mb-5">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-inset ring-primary/10 min-[400px]:size-8 sm:size-9 sm:rounded-xl">
          <Sparkles
            className="size-3.5 text-primary/40 min-[400px]:size-4 sm:size-[18px]"
            strokeWidth={2}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-0.5">
          <SkeletonItem className="h-3 w-28 bg-bg-hover min-[360px]:h-[13px] min-[360px]:w-32 min-[400px]:h-3.5 min-[400px]:w-36 sm:h-4 sm:w-44" />
          <SkeletonItem className="h-[9px] w-32 bg-bg-hover min-[360px]:h-2.5 min-[360px]:w-36 min-[400px]:h-[11px] min-[400px]:w-40 sm:h-3 sm:w-48" />
        </div>
      </div>

      {/* Featured Card */}
      <div className="relative block w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card min-[400px]:rounded-3xl sm:rounded-4xl">
        {/* Image */}
        <div className="relative h-[150px] overflow-hidden bg-bg-hover min-[360px]:h-[165px] min-[400px]:h-[180px] min-[480px]:h-[195px] sm:h-[220px] md:h-[240px] lg:h-[260px] xl:h-[280px] 2xl:h-[300px]">
          <SkeletonItem className="size-full rounded-none bg-bg-hover" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="flex h-full w-full min-w-0 flex-col items-start justify-around p-3 min-[360px]:p-3.5 min-[400px]:p-4 sm:p-6 md:p-7 lg:p-8 xl:p-9">
            {/* Eyebrow */}
            <SkeletonItem className="h-2 w-28 bg-bg-card/70 min-[360px]:h-[9px] min-[360px]:w-32 min-[400px]:h-2.5 min-[400px]:w-36 sm:h-[11px] sm:w-40 lg:h-3" />

            {/* Category Name */}
            <div className="flex w-full min-w-0 flex-col gap-1.5">
              <SkeletonItem className="h-5 w-3/4 max-w-[200px] bg-bg-card/70 min-[360px]:h-6 min-[360px]:max-w-[230px] min-[400px]:h-7 min-[400px]:max-w-[260px] min-[480px]:h-8 min-[480px]:max-w-[290px] sm:h-10 sm:max-w-[350px] lg:h-12 lg:max-w-[400px] xl:h-[50px] xl:max-w-[440px]" />
            </div>

            {/* Explore Button */}
            <div className="flex h-7 w-[115px] animate-pulse items-center justify-center gap-2 rounded-lg bg-primary/50 min-[360px]:h-8 min-[400px]:w-[125px] sm:h-9 sm:w-[145px]">
              <SkeletonItem className="h-2 w-20 bg-white/50 min-[400px]:w-[88px] sm:w-[100px]" />
              <SkeletonItem className="size-3 rounded-sm bg-white/50 min-[400px]:size-3.5 sm:size-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(FeaturedCategorySkeleton);
