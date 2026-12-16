import React from "react";

// Icons
import { ChevronDown, LoaderCircle } from "lucide-react";

// Components
import Button from "../../../../../components/UI/Button";

const ProductReviewsLoadMore = ({
  visibleCount,
  totalCount,
  onLoadMore,
  isLoading = false,
}) => {
  const hasMore = visibleCount < totalCount;

  if (!hasMore) return null;

  return (
    <div className="flex flex-col items-center gap-2.5 pt-3 min-[375px]:gap-3 min-[375px]:pt-4">
      {/* REVIEWS COUNT */}
      <p className="text-[9px] font-medium leading-none text-text-secondary min-[375px]:text-[10px] sm:text-xs">
        Showing {visibleCount} of {totalCount} reviews
      </p>

      {/* LOAD MORE BUTTON */}
      <Button
        type="button"
        variant="outlined"
        disabled={isLoading}
        onClick={onLoadMore}
        endIcon={
          isLoading ? (
            <LoaderCircle className="size-3 animate-spin min-[375px]:size-3.5 sm:size-4" />
          ) : (
            <ChevronDown className="size-3 min-[375px]:size-3.5 sm:size-4" />
          )
        }
      >
        {isLoading ? "Loading..." : "View more reviews"}
      </Button>
    </div>
  );
};

export default React.memo(ProductReviewsLoadMore);
