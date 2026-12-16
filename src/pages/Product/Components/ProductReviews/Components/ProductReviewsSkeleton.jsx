import React from "react";
import ProductReviewCardSkeleton from "./ProductReviewCardSkeleton";

const ProductReviewsSkeleton = ({ count = 3 }) => {
  return (
    <div className="flex flex-col">
      {Array.from({ length: count }).map((_, index) => (
        <ProductReviewCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default React.memo(ProductReviewsSkeleton);
