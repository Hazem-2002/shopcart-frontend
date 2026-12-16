import React from "react";
import { MessageSquare } from "lucide-react";

const ProductEmptyReviewsState = () => {
  return (
    <div className="flex h-full min-h-[200px] flex-col items-center justify-center px-4 py-8 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <MessageSquare size={22} />
      </div>

      <h3 className="mt-3 text-sm font-bold text-text-primary">
        No reviews yet
      </h3>

      <p className="mt-1 max-w-[250px] text-[11px] leading-relaxed text-text-secondary sm:text-xs">
        Be the first to share your experience with this product.
      </p>
    </div>
  );
};

export default React.memo(ProductEmptyReviewsState);
