import React from "react";

// Components
import { CircularProgress } from "@mui/material";

const CheckoutLoading = () => {
  return (
    <div className="flex min-h-[160px] h-full flex-col items-center justify-center gap-3 px-3 py-6 min-[375px]:min-h-[170px] min-[400px]:gap-3.5 sm:min-h-[190px] sm:gap-4 sm:py-8">
      <CircularProgress
        thickness={4}
        className="!text-primary !size-8 sm:!size-9"
      />

      <div className="w-full space-y-1 text-center min-[400px]:space-y-1.5">
        <p className="text-[13px] text-primary font-semibold leading-5 min-[375px]:text-sm sm:text-base">
          Preparing Secure Checkout
        </p>

        <p className="mx-auto max-w-[280px] text-[11px] leading-[17px] text-text-secondary min-[375px]:max-w-[320px] min-[375px]:text-xs sm:max-w-none sm:text-sm sm:leading-5">
          Please wait while we initialize your payment form...
        </p>
      </div>
    </div>
  );
};

export default React.memo(CheckoutLoading);
