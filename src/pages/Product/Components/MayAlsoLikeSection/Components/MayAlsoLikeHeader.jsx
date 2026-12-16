import React from "react";

// Icons
import { Sparkles } from "lucide-react";

// Components
import NavigationControls from "./NavigationControls";

const MayAlsoLikeHeader = ({ swiper, swiperState }) => {
  return (
    <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <Sparkles
            size={16}
            className="min-[375px]:size-[18px] sm:size-[22px]"
          />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-primary sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-col">
          <p className="text-[7px] font-bold uppercase tracking-[0.13em] text-primary min-[375px]:text-[8px] sm:text-[10px] sm:tracking-[0.16em]">
            More to explore
          </p>

          <h2 className="mt-0.5 truncate text-sm font-extrabold leading-tight tracking-tight text-text-primary min-[375px]:text-base sm:mt-1 sm:text-xl">
            You May Also Like
          </h2>
        </div>
      </div>

      <NavigationControls swiper={swiper} swiperState={swiperState} />
    </div>
  );
};

export default React.memo(MayAlsoLikeHeader);
