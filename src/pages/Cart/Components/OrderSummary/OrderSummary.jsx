import React, { useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

// Icons
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  LockKeyhole,
  ReceiptText,
  Tag,
  Truck,
  X,
  TicketCheck,
} from "lucide-react";

// Components
import { CircularProgress, Collapse } from "@mui/material";
import Button from "../../../../components/UI/Button";
import IconButton from "../../../../components/UI/IconButton";
import Input from "../../../../components/UI/Input";

// Thunks
import { applyCoupon } from "../../../../features/cart/thunks/applyCoupon";
import { removeCoupon } from "../../../../features/cart/thunks/removeCoupon";
import { createCheckout } from "../../../../features/payment/thunks/createCheckout";

// utils
import {
  queueCartRequest,
  getCartQueueLength,
} from "../../../../features/cart/utils/cartQueue";
import { formatPrice } from "../../../../utils/formatPrice";

// toast
import { toast } from "react-toastify";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);
  const { selectedAddress } = useSelector((state) => state.addresses);
  const [couponCode, setCouponCode] = useState("");
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const {
    quantity = 0,
    totalPrice = 0,
    totalDiscount = 0,
    shippingPrice = 0,
    taxPrice = 0,
    taxRate = 0,
    finalPrice = 0,
    coupon = null,
  } = cart;

  const hasDiscount = totalDiscount > 0;
  const hasCoupon = Boolean(coupon);

  const handleApplyCoupon = async () => {
    setCouponLoading(true);
    try {
      await queueCartRequest(() =>
        dispatch(applyCoupon({ couponCode })).unwrap(),
      );
      setCouponCode("");
      toast.success("Coupon applied successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to apply coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = async () => {
    setCouponLoading(true);
    try {
      await queueCartRequest(() => dispatch(removeCoupon()).unwrap());
      toast.success("Coupon removed successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to remove coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const waitForCartQueue = useCallback(async () => {
    while (getCartQueueLength() > 0) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }, []);

  const onPlaceOrder = async () => {
    try {
      if (!selectedAddress) {
        toast.error(
          "Please select a shipping address before placing the order",
        );
        return;
      }
      setIsPlacingOrder(true);

      await waitForCartQueue();

      await dispatch(createCheckout()).unwrap();

      toast.dismiss();
      toast.clearWaitingQueue();

      navigate("/checkout");
    } catch (error) {
      console.log(error.message || "Failed to place order");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (!cart) return null;

  return (
    <aside className="min-w-0 rounded-xl border border-border shadow bg-bg-card p-3 min-[375px]:p-3.5 sm:p-4 lg:p-5">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-2 min-[375px]:mb-3.5 sm:mb-4">
        {/* Title & Icon */}
        <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
          <div className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary min-[375px]:size-8 sm:size-9">
            <ReceiptText
              className="block size-4 min-[375px]:size-[17px] sm:size-[18px]"
              strokeWidth={1.8}
            />
          </div>

          <h2 className="truncate text-[12px] font-semibold leading-5 text-text-primary min-[375px]:text-[13px] sm:text-sm">
            Order Summary
          </h2>
        </div>

        {/* Items Count */}
        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold leading-4 text-primary min-[375px]:px-2.5 min-[375px]:text-[10.5px] sm:text-[11px]">
          {quantity} {quantity === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-text-secondary sm:text-sm">
            Subtotal
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {formatPrice(totalPrice, 2)}
          </span>
        </div>

        {hasDiscount && (
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
              <Tag size={13} />
              Discount
              <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                {parseFloat(
                  (
                    Math.round((totalDiscount / totalPrice) * 100 * 100) / 100
                  ).toFixed(2),
                )}
                % OFF
              </span>
            </span>

            <span className="text-xs font-medium text-emerald-600 sm:text-sm">
              - {formatPrice(totalDiscount, 2)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
            <Truck size={14} />
            Shipping
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {shippingPrice === 0 ? "Free" : formatPrice(shippingPrice, 2)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-text-secondary sm:text-sm">
            Tax (VAT) ({(taxRate * 100).toFixed(0)}%)
          </span>

          <span className="text-xs font-medium text-text-primary sm:text-sm">
            {formatPrice(taxPrice, 2)}
          </span>
        </div>
      </div>

      {/* Coupon */}
      <div className="my-4 border-y border-border">
        <button
          type="button"
          onClick={() => setCouponOpen((prev) => !prev)}
          className="group flex w-full py-3 cursor-pointer items-center justify-between gap-2"
        >
          <span className="flex min-w-0 items-center gap-2 text-[12px] font-semibold leading-5 text-text-primary transition-colors group-hover:text-primary min-[375px]:text-[13px] sm:gap-2.5 sm:text-sm">
            <Tag className="size-3.5 shrink-0 text-primary min-[375px]:size-[15px] sm:size-4" />
            <span>Have a promo code?</span>
          </span>

          {couponOpen ? (
            <ChevronUp className="size-3.5 shrink-0 text-text-secondary transition-colors group-hover:text-primary min-[375px]:size-[15px] sm:size-4" />
          ) : (
            <ChevronDown className="size-3.5 shrink-0 text-text-secondary transition-colors group-hover:text-primary min-[375px]:size-[15px] sm:size-4" />
          )}
        </button>

        <Collapse
          in={couponOpen}
          timeout={300}
          easing={{
            enter: "cubic-bezier(0.22, 1, 0.36, 1)",
            exit: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <div className="mb-3 space-y-2.5">
            {hasCoupon ? (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2 min-[375px]:p-2.5 sm:gap-3 sm:p-3">
                <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 min-[375px]:size-9">
                    <Check
                      className="block size-4 min-[375px]:size-[17px]"
                      strokeWidth={2.2}
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold leading-4 text-text-primary min-[375px]:text-xs">
                      Coupon Applied
                    </p>

                    <p className="text-[10px] leading-4 text-text-secondary min-[375px]:text-[10.5px] sm:text-[11px]">
                      Your discount has been applied.
                    </p>
                  </div>
                </div>

                <IconButton
                  type="button"
                  disabled={couponLoading}
                  onClick={handleRemoveCoupon}
                  className="!size-6 !shrink-0 !rounded-lg !text-secondary hover:!text-primary min-[360px]:!size-7 sm:!size-8"
                  aria-label="Remove coupon"
                >
                  {couponLoading ? (
                    <CircularProgress
                      size={15}
                      className="!text-primary"
                      thickness={4}
                    />
                  ) : (
                    <X className="block size-4" strokeWidth={1.8} />
                  )}
                </IconButton>
              </div>
            ) : (
              <>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleApplyCoupon();
                  }}
                  className="flex items-center gap-2"
                >
                  <Input
                    value={couponCode}
                    onChange={(event) => {
                      setCouponCode(event.target.value);
                    }}
                    placeholder="Enter coupon code"
                    className="w-full"
                  />

                  <Button
                    type="submit"
                    loading={couponLoading}
                    disabled={!couponCode.trim() || couponLoading}
                    startIcon={<TicketCheck />}
                    iconSize={14}
                    className="!h-8 !shrink-0 !rounded-md !px-3 min-[375px]:!h-9 sm:!px-4"
                    variant="contained"
                  >
                    Apply
                  </Button>
                </form>
              </>
            )}
          </div>
        </Collapse>
      </div>

      {/* Total */}
      <div className="space-y-1.5 min-[375px]:space-y-2">
        <div className="flex items-center justify-between gap-2.5">
          <span className="text-[12px] font-semibold leading-5 text-text-primary min-[375px]:text-[13px] sm:text-sm">
            Total Amount
          </span>

          <span className="text-sm font-bold leading-5 text-primary min-[375px]:text-base sm:text-lg">
            {formatPrice(finalPrice, 2)}
          </span>
        </div>

        <p className="text-[10px] leading-4 text-text-secondary min-[375px]:text-[10.5px] sm:text-[11px]">
          Inclusive of all taxes and shipping fees
        </p>
      </div>

      {/* Place Order */}
      <div className="mt-4 flex flex-col items-center gap-2.5 min-[375px]:mt-5 min-[375px]:gap-3 sm:mt-6 sm:gap-3.5">
        <Button
          type="button"
          onClick={onPlaceOrder}
          loading={isPlacingOrder}
          disabled={quantity === 0}
          endIcon={
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 will-change-transform"
            />
          }
          className="!w-full"
        >
          Place Order
        </Button>

        {/* Security */}
        <div className="flex items-center justify-center gap-1.5">
          <LockKeyhole
            size={11}
            className="shrink-0 text-emerald-600 min-[375px]:size-3 sm:size-[13px]"
          />

          <span className="text-[10px] leading-4 text-text-secondary min-[375px]:text-[10.5px] sm:text-[11px]">
            Secure & Protected Checkout
          </span>
        </div>
      </div>
    </aside>
  );
};

export default React.memo(OrderSummary);
