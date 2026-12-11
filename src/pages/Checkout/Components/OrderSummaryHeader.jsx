import React, { useMemo } from "react";

// Icons
import { Package } from "lucide-react";

const OrderSummaryHeader = ({ cart }) => {
  const totalItems = useMemo(
    () =>
      cart.cartItems.reduce(
        (total, item) =>
          total +
          (item.variants?.length
            ? item.variants.reduce((sum, variant) => sum + variant.quantity, 0)
            : item.quantity),
        0,
      ),
    [cart.cartItems],
  );

  return (
    <div className="flex min-w-0 items-center justify-between gap-2.5 border-b border-border bg-bg-surface px-3.5 py-3.5 min-[375px]:px-4 min-[400px]:py-4 sm:px-5 sm:py-[18px] lg:px-6">
      {/* Heading */}
      <div className="flex grow min-w-0 items-center gap-2.5 sm:gap-3">
        {/* Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary min-[400px]:size-10 sm:rounded-[13px]">
          <Package className="size-[17px] sm:size-[19px]" />
        </div>

        {/* Title & Description */}
        <div className="min-w-0 grow">
          <div className="w-full flex flex-wrap max-xs:justify-between items-center gap-2 min-[375px]:gap-2.5">
            <h2 className="text-[13px] font-bold leading-5 tracking-tight text-text-primary min-[375px]:text-sm sm:text-[15px]">
              Order Summary
            </h2>

            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-bg-card px-2 py-1 text-[11px] leading-none min-[375px]:px-2.5 sm:gap-1 sm:py-1.5">
              <span className="font-bold tabular-nums text-primary">
                {totalItems}
              </span>

              <span className="font-medium text-text-secondary">
                {totalItems === 1 ? "Item" : "Items"}
              </span>
            </span>
          </div>

          <p className="mt-0.5 truncate text-[10px] leading-4 text-text-secondary min-[375px]:text-[10.5px] sm:text-[11px]">
            Review your items before payment
          </p>
        </div>
      </div>

      {/* Order Indicator */}
      <div className="max-xs:hidden flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-bg-card px-2 py-1.5 min-[375px]:px-2.5 sm:gap-2 sm:px-3">
        <span className="size-1.5 rounded-full bg-primary sm:size-2" />

        <span className="text-[9px] font-semibold text-text-secondary min-[375px]:text-[10px] sm:text-[11px]">
          Your Order
        </span>
      </div>
    </div>
  );
};

export default React.memo(OrderSummaryHeader);
