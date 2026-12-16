import React from "react";
import { Rating } from "@mui/material";

const CustomRating = ({
  ratingsAverage = 0,
  ratingsQuantity = 0,
  precision = 0.5,
  readOnly = true,
  size = "small",
  showAverage = true,
  showQuantity = true,
  className = "",
  value,
  onChange,
}) => {
  const average = Number(value ?? ratingsAverage) || 0;
  const quantity = Number(ratingsQuantity) || 0;

  return (
    <div
      className={`flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 sm:gap-x-2 ${className}`}
    >
      {/* STARS */}
      <Rating
        value={average}
        precision={precision}
        readOnly={readOnly}
        onChange={onChange}
        size={size}
        className="
          max-w-full
          [&_.MuiRating-icon]:text-[16px]
          min-[375px]:[&_.MuiRating-icon]:text-[18px]
          sm:[&_.MuiRating-icon]:text-[20px]
          [&_.MuiRating-iconEmpty]:!text-secondary
        "
        getLabelText={(value) => `${value} Star${value !== 1 ? "s" : ""}`}
      />

      {/* AVERAGE */}
      {showAverage && (
        <span className="shrink-0 text-[9px] font-semibold leading-none tabular-nums text-text-primary min-[375px]:text-[10px] sm:text-xs">
          {average.toFixed(1)}
        </span>
      )}

      {/* QUANTITY */}
      {showQuantity && (
        <span className="shrink-0 text-[9px] leading-none tabular-nums text-text-secondary min-[375px]:text-[10px] sm:text-xs">
          ({quantity})
        </span>
      )}
    </div>
  );
};

export default React.memo(CustomRating);
