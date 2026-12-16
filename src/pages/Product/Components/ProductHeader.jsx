import React from "react";

// components
import Rating from "../../../components/UI/Rating";

const ProductHeader = ({ product }) => {
  return (
    <div className="flex min-w-0 items-start justify-between gap-3 lg:border-b border-border pb-3.5 min-[400px]:pb-4 sm:pb-5">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 min-[400px]:gap-2 sm:gap-2.5">
        {/* Brand */}
        <p className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-primary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs sm:tracking-[0.14em]">
          {product?.brand?.name}
        </p>

        {/* Product Name */}
        <h2 className="line-clamp-2 break-words text-[13px] font-bold leading-snug tracking-tight text-text-primary min-[375px]:text-sm min-[400px]:text-base sm:text-xl sm:leading-tight">
          {product?.name}
        </h2>

        {/* Rating */}
        <div className="mt-0.5">
          <Rating
            ratingsAverage={product?.ratingsAverage}
            ratingsQuantity={product?.ratingsQuantity}
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductHeader);
