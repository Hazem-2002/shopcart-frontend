import React from "react";

// Icons
import { MessageSquare } from "lucide-react";

const ProductReviewsHeader = ({ ratingsQuantity = 0 }) => {
  return (
    <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
      {/* ICON */}
      <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
        <MessageSquare
          size={16}
          className="min-[375px]:size-[18px] sm:size-[22px]"
        />

        <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-primary sm:size-2.5" />
      </div>

      {/* CONTENT */}
      <div className="flex min-w-0 flex-col">
        <p className="text-[7px] font-bold uppercase tracking-[0.13em] text-primary min-[375px]:text-[8px] sm:text-[10px] sm:tracking-[0.16em]">
          Customer Feedback
        </p>

        <h2 className="mt-0.5 truncate text-sm font-extrabold leading-tight tracking-tight text-text-primary min-[375px]:text-base sm:mt-1 sm:text-xl">
          Customer Reviews
        </h2>

        <p className="mt-0.5 text-[8px] leading-relaxed text-text-secondary min-[375px]:text-[9px] sm:text-xs">
          {ratingsQuantity} {ratingsQuantity === 1 ? "Review" : "Reviews"}
        </p>
      </div>
    </div>
  );
};

export default React.memo(ProductReviewsHeader);
