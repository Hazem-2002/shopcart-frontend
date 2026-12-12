import React from "react";
import { Tag, Truck, ReceiptText } from "lucide-react";

// Utils
import { formatPrice } from "../../../utils/formatPrice";

const CheckoutPriceSummary = ({ cart }) => {
  if (!cart) return null;

  return (
    <div className="border-t border-border bg-bg-surface/25 px-3 py-4 min-[375px]:px-3.5 sm:px-4 sm:py-5">
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3 min-[375px]:mb-4 sm:pb-3.5">
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary sm:size-8">
            <ReceiptText className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </div>

          <div>
            <h3 className="text-[12px] font-semibold leading-5 text-text-primary min-[375px]:text-[13px] sm:text-sm">
              Price Summary
            </h3>

            <p className="text-[10px] leading-4 text-text-secondary sm:text-[11px]">
              Breakdown of your order total
            </p>
          </div>
        </div>

        <span className="rounded-full bg-primary/10 px-2 py-1 text-[9px] font-semibold text-primary sm:text-[10px]">
          {cart.quantity} Items
        </span>
      </div>

      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-text-secondary sm:text-sm">
            Subtotal
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {formatPrice(cart.totalPrice, 2)}
          </span>
        </div>

        {/* Discount */}
        {cart.totalDiscount > 0 && (
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="flex shrink-0 items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
                <Tag size={13} />
                Discount
              </span>

              {cart.coupon?.code && (
                <span className="inline-flex min-w-0 items-center gap-0.5 rounded border border-emerald-500/15 bg-emerald-500/5 px-1 py-0.5 text-[9px] font-semibold leading-tight text-emerald-600 dark:text-emerald-400 sm:text-[10px]">
                  <span className="truncate">{cart.coupon.code}</span>
                  <span className="shrink-0 opacity-75">
                    {cart.coupon.discount}%
                  </span>
                </span>
              )}
            </div>

            <span className="shrink-0 whitespace-nowrap text-xs font-medium text-emerald-600 sm:text-sm">
              - {formatPrice(cart.totalDiscount, 2)}
            </span>
          </div>
        )}

        {/* Shipping */}
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
            <Truck size={14} />
            Shipping
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {cart.shippingPrice === 0
              ? "Free"
              : formatPrice(cart.shippingPrice, 2)}
          </span>
        </div>

        {/* Tax */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-text-secondary sm:text-sm">
            Tax (VAT) ({(cart.taxRate * 100).toFixed(0)}%)
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {formatPrice(cart.taxPrice, 2)}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="mt-4 border-t border-dashed border-border pt-3 min-[375px]:pt-4">
        <div className="flex items-center justify-between gap-2.5">
          <span className="text-[12px] font-semibold leading-5 text-text-primary min-[375px]:text-[13px] sm:text-sm">
            Total Amount
          </span>

          <span className="text-sm font-bold leading-5 text-primary min-[375px]:text-base sm:text-lg">
            {formatPrice(cart.finalPrice, 2)}
          </span>
        </div>

        <p className="mt-1 text-[10px] leading-4 text-text-secondary min-[375px]:text-[10.5px] sm:text-[11px]">
          Inclusive of all taxes and shipping fees
        </p>
      </div>
    </div>
  );
};

export default React.memo(CheckoutPriceSummary);
