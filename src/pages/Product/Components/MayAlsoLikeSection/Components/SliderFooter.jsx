import React from "react";

const SliderFooter = ({ swiper, swiperState, products }) => {
  return (
    <div className="flex items-center gap-2.5 mt-4 mb-0.5 sm:gap-4">
      {/* Progress Bar */}
      <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-border/60 sm:h-1.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary-active shadow-[0_0_8px] shadow-primary/25 transition-all duration-500 ease-out"
          style={{
            width: `${
              ((swiperState.isEnd
                ? swiperState.totalSlides
                : swiperState.currentSlide + 1) /
                swiperState.totalSlides) *
              100
            }%`,
          }}
        />
      </div>

      {/* Slide Counter */}
      <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border/70 bg-bg-surface px-2 py-1.5 shadow min-[480px]:gap-2 min-[480px]:px-2.5 sm:rounded-xl sm:px-3 sm:py-2">
        <span className="text-xs font-bold tabular-nums tracking-tight text-primary min-[480px]:text-[13px] sm:text-sm">
          {String(
            !swiperState.isEnd
              ? (() => {
                  const slidesPerView =
                    Number(swiper?.params?.slidesPerView) || 0;
                  const currentSlide = Number(swiperState.currentSlide) || 0;

                  const total = slidesPerView + currentSlide;

                  return total > products.length ? total - 1 : total;
                })().toFixed(1)
              : products.length.toFixed(1),
          ).padStart(2, "0")}
        </span>

        <span className="h-2.5 w-px bg-border sm:h-3" />

        <span className="text-[10px] font-semibold tabular-nums text-text-secondary min-[480px]:text-[11px] sm:text-xs">
          {String(products.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};

export default React.memo(SliderFooter);
