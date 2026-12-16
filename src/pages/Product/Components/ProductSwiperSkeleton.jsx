import React from "react";
import { useMediaQuery } from "@mui/material";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductSwiperSkeleton = () => {
  const isAbove420 = useMediaQuery("(min-width: 420px)");

  const showImages = isAbove420 ? 4 : 3;

  return (
    <div className="grid h-[320px] max-h-[320px] grid-cols-1 grid-rows-[1fr_auto] gap-4 overflow-hidden min-[400px]:h-[340px] min-[400px]:max-h-[340px] sm:h-[380px] sm:max-h-[380px] lg:h-[inherit] lg:max-h-[550px]">
      {/* Main Image */}
      <div className="flex h-full min-h-0 w-full items-center justify-center overflow-hidden rounded-2xl p-0.5">
        <div className="flex size-full items-center justify-center rounded-xl border border-border bg-bg-surface p-3 shadow min-[400px]:rounded-2xl">
          <SkeletonItem className="size-full rounded-lg" />
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex h-full w-full gap-[15px] overflow-hidden">
        {Array.from({ length: showImages }).map((_, index) => (
          <div
            key={index}
            className="h-18 shrink-0 p-1.5 sm:h-20 md:h-22 lg:h-25"
            style={{
              width: `calc((100% - ${15 * (showImages - 1)}px) / ${showImages})`,
            }}
          >
            <div className="size-full overflow-hidden rounded-xl border border-border bg-bg-surface p-0.5 shadow min-[400px]:rounded-2xl">
              <SkeletonItem className="size-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(ProductSwiperSkeleton);
