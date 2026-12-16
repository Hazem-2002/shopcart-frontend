import React from "react";

// Icons
import { MessageSquare } from "lucide-react";

const ProductEmptyReviewsState = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-bg-surface p-4 text-center shadow min-[400px]:p-5 sm:rounded-3xl sm:p-6 lg:p-7">
      {/* Decorative Accent */}
      <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-r-full bg-primary/70" />

      <div className="flex flex-col items-center py-5 sm:py-7">
        <div className="flex size-12 items-center justify-center rounded-xl border border-border/70 bg-bg-main/50 text-text-secondary sm:size-14 sm:rounded-2xl">
          <MessageSquare size={21} className="sm:size-6" />
        </div>

        <h3 className="mt-3.5 text-sm font-bold text-text-primary sm:mt-4 sm:text-base">
          No reviews yet
        </h3>

        <p className="mx-auto mt-1.5 text-[10px] leading-[2] text-text-secondary min-[400px]:text-[11px] sm:mt-2 sm:text-xs">
          Be the first to share your experience with this product. Your feedback
          helps other customers make better decisions.
        </p>
      </div>

      {/* Bottom Accent */}
      <div className="mt-2 flex items-center gap-2 border-t border-border/60 pt-3 text-left sm:mt-3 sm:pt-4">
        <div className="size-1.5 rounded-full bg-primary" />

        <span className="text-[9px] font-semibold uppercase tracking-wider text-text-secondary sm:text-[10px]">
          Customer feedback
        </span>
      </div>
    </div>
  );
};

export default React.memo(ProductEmptyReviewsState);
