import React, { useState } from "react";

// MUI
import Collapse from "@mui/material/Collapse";

// Icons
import {
  Package,
  CalendarDays,
  CreditCard,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Tag,
} from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

// utils
import { formatPrice } from "../../../utils/formatPrice";
import { formatDate } from "../../../utils/formatDate";

const orderStatusStyles = {
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  shipped: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  delivered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const paymentStatusStyles = {
  paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  unpaid: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  failed: "bg-red-500/10 text-red-600 dark:text-red-400",
  refunded: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  cancelled: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const OrderCard = ({ order }) => {
  const [showAllProducts, setShowAllProducts] = useState(false);

  const {
    _id,
    createdAt,
    cartItems = [],
    taxRate,
    taxPrice,
    shippingPrice,
    totalDiscount,
    coupon,
    finalPrice,
    paymentMethod,
    paymentStatus,
    orderStatus,
    paidAt,
    payment,
  } = order;

  // PRODUCTS & VARIANTS
  const orderItems = cartItems.flatMap((item) => {
    const variants = item.variants || [];

    if (!variants.length) {
      return [{ ...item, variant: null }];
    }

    return variants.map((variant) => ({
      ...item,
      variant,
    }));
  });

  const initialItems = orderItems.slice(0, 2);
  const additionalItems = orderItems.slice(2);

  const totalQuantity = cartItems.reduce(
    (total, item) =>
      total +
      (item.variants?.length
        ? item.variants.reduce(
            (sum, variant) => sum + (Number(variant.quantity) || 0),
            0,
          )
        : Number(item.quantity) || 0),
    0,
  );

  // ORDER INFO
  const orderNumber = _id.slice(-8).toUpperCase();

  const statusStyle =
    orderStatusStyles[orderStatus] || "bg-bg-surface text-text-secondary";

  const paymentStyle =
    paymentStatusStyles[paymentStatus] || "bg-bg-surface text-text-secondary";

  // PRODUCT ROW
  const renderProduct = (item) => {
    const product = item.product;
    const variant = item.variant;

    const image = variant?.image?.image_url || product?.productCover?.image_url;

    const variantDetails = [variant?.color?.color, variant?.size]
      .filter(Boolean)
      .join(" · ");

    const quantity = Number(variant?.quantity ?? item.quantity) || 0;

    const itemPrice = Number(
      variant
        ? (variant.price ?? product.price ?? 0) * quantity
        : (item.totalItemPriceAfterDiscount ?? item.totalItemPrice ?? 0),
    );

    const unitPrice = quantity > 0 ? itemPrice / quantity : 0;

    return (
      <div
        key={`${item._id}-${variant?._id || "no-variant"}`}
        className="flex min-w-0 items-center gap-2.5 min-[375px]:gap-3 sm:gap-3.5"
      >
        {/* PRODUCT IMAGE */}
        <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white ring-[1.5px] ring-primary/45 dark:ring-primary ring-offset-[2px] ring-offset-bg-card sm:rounded-lg min-[375px]:size-12 min-[400px]:size-14 sm:size-16">
          <img
            src={image}
            alt={product?.name || "Product"}
            loading="lazy"
            className="size-full object-contain p-1.5"
          />

          <div className="absolute hidden size-full bg-black/15 dark:block" />
        </div>

        {/* PRODUCT INFO */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 self-stretch">
          <h4 className="truncate text-[10px] font-semibold leading-snug text-text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-sm">
            {product?.name || "Product"}
          </h4>

          {variantDetails && (
            <p className="truncate text-[9px] leading-snug text-text-secondary min-[400px]:text-[10px] sm:text-xs">
              {variantDetails}
            </p>
          )}

          {/* QUANTITY & UNIT PRICE */}
          <div className="flex flex-wrap items-center gap-x-1 text-[9px] leading-snug text-text-secondary min-[400px]:text-[10px] sm:text-xs">
            <span>Qty: {quantity}</span>
            <span>×</span>

            <span className="hidden font-medium text-text-primary min-[400px]:inline">
              {formatPrice(unitPrice, 2)}
            </span>

            <span className="font-medium text-text-primary min-[400px]:hidden">
              {formatPrice(unitPrice, 0)}
            </span>

            <span className="hidden sm:inline-block">/ unit</span>
          </div>
        </div>

        {/* ITEM TOTAL */}
        <div className="shrink-0 text-right">
          <p className="whitespace-nowrap text-[10px] font-semibold text-text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-sm">
            {formatPrice(itemPrice, 2)}
          </p>

          <p className="mt-1 text-[8px] text-text-secondary min-[400px]:text-[9px] sm:text-[10px]">
            Item Total
          </p>
        </div>
      </div>
    );
  };

  return (
    <article className="group relative overflow-hidden rounded-xl border border-border shadow transition-all sm:rounded-2xl">
      {/* TOP SECTION */}
      <div className="flex items-center justify-between gap-3 border-b border-border p-3 min-[375px]:p-3.5 min-[400px]:gap-3.5 min-[400px]:p-4 sm:gap-4 sm:p-5">
        {/* ORDER INFO */}
        <div className="min-w-0 space-y-1.5 min-[400px]:space-y-2">
          {/* ORDER NUMBER & QUANTITY */}
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-xs font-bold tracking-tight text-text-primary min-[375px]:text-[13px] min-[400px]:text-sm sm:text-base">
              Order #{orderNumber}
            </h3>

            <span className="size-1 shrink-0 rounded-full bg-text-secondary/50" />

            <span className="text-[10px] font-medium text-text-secondary min-[375px]:text-[11px] sm:text-xs">
              {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
            </span>
          </div>

          {/* ORDER DATE */}
          <div className="flex items-center gap-1.5 text-text-secondary">
            <CalendarDays
              className="size-3 shrink-0 min-[375px]:size-3.5 sm:size-4"
              strokeWidth={1.8}
            />

            <span className="text-[10px] leading-none min-[375px]:text-[11px] sm:text-xs">
              {formatDate(createdAt)}
            </span>
          </div>
        </div>

        {/* ORDER STATUS */}
        <span
          className={`inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold capitalize leading-4 min-[375px]:gap-1.5 min-[375px]:px-2.5 min-[375px]:py-1.5 min-[400px]:text-[10px] sm:px-3 sm:py-1.5 sm:text-xs ${statusStyle}`}
        >
          <span className="size-1.25 shrink-0 rounded-full bg-current min-[375px]:size-[6px] sm:size-1.75" />

          <span className="truncate">{orderStatus}</span>
        </span>
      </div>

      {/* PRODUCTS SECTION */}
      <div className="space-y-3.5 p-3.5 min-[400px]:p-4 sm:space-y-4 sm:p-5">
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between gap-3">
          {/* SECTION TITLE */}
          <div className="flex min-w-0 items-center gap-1.5 min-[375px]:gap-2">
            <Package className="size-3.5 shrink-0 text-text-secondary min-[400px]:size-4" />

            <h4 className="text-[11px] font-semibold text-text-primary min-[375px]:text-xs min-[400px]:text-[13px]">
              Order Items
            </h4>
          </div>

          {/* PRODUCTS COUNT */}
          <span className="shrink-0 rounded-full bg-primary/7 px-2 py-1.5 text-[9px] font-medium leading-none text-text-primary/95 dark:bg-primary/50 min-[375px]:text-[10px] min-[400px]:px-2.5 sm:text-[11px]">
            {orderItems.length}{" "}
            {orderItems.length === 1 ? "Product" : "Products"}
          </span>
        </div>

        {/* INITIAL PRODUCTS */}
        <div className="space-y-4.5 sm:space-y-5 px-1">
          {initialItems.map(renderProduct)}
        </div>

        {/* ADDITIONAL PRODUCTS */}
        <Collapse
          in={showAllProducts}
          timeout={250}
          easing={{
            enter: "cubic-bezier(0.22, 1, 0.36, 1)",
            exit: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          className="!w-full"
        >
          <div className="flex flex-col gap-4.5 px-1 py-1 sm:gap-5">
            {additionalItems.map(renderProduct)}
          </div>
        </Collapse>

        {/* SHOW ALL / SHOW LESS */}
        {additionalItems.length > 0 && (
          <Button
            type="button"
            variant="outlined"
            onClick={() => setShowAllProducts((prev) => !prev)}
            aria-expanded={showAllProducts}
            endIcon={
              <ChevronDown
                className={`size-3.5 transition-transform duration-300 sm:size-4 ${
                  showAllProducts ? "rotate-180" : ""
                }`}
              />
            }
            className="!h-7.5 !w-full !rounded-lg sm:!h-9"
          >
            {showAllProducts
              ? "Show Less"
              : `Show All ${orderItems.length} Products`}
          </Button>
        )}
      </div>

      {/* ORDER SUMMARY */}
      <div className="flex items-center justify-between gap-3 border-t border-border bg-bg-surface/50 p-3 min-[375px]:p-3.5 min-[400px]:p-4 sm:gap-5 sm:p-5">
        {/* PAYMENT INFO & PRICE BREAKDOWN */}

        {/* LARGE SCREENS */}
        <div className="hidden min-w-0 grow sm:grid sm:grid-cols-2 sm:items-center sm:gap-5 xl:gap-7">
          {/* PAYMENT DETAILS */}
          <div className="flex min-w-0 flex-col justify-between self-stretch">
            {/* HEADER */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-text-secondary">
                <CreditCard className="size-3.5 shrink-0" />

                <span className="text-[11px] font-medium min-[1280px]:text-xs">
                  Payment Details
                </span>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold capitalize min-[1280px]:text-[10px] ${paymentStyle}`}
              >
                <CheckCircle2 className="size-3 shrink-0" />
                {paymentStatus || "Unknown"}
              </span>
            </div>

            {/* PAYMENT METHOD */}
            <div className="mt-3 flex min-w-0 items-center gap-2.5 grow">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary min-[1280px]:size-10">
                <CreditCard className="size-[17px] min-[1280px]:size-[18px]" />
              </div>

              <div className="flex min-w-0 grow flex-col gap-1">
                <span className="truncate text-[11px] font-semibold capitalize text-text-primary min-[1280px]:text-xs">
                  {paymentMethod === "card"
                    ? "Card"
                    : paymentMethod === "cash_on_delivery"
                      ? "Cash on Delivery"
                      : paymentMethod === "online_payment"
                        ? "Online Payment"
                        : paymentMethod || "N/A"}
                </span>

                <span className="flex min-w-0 items-center gap-1 text-[9px] text-text-secondary min-[1280px]:text-[10px]">
                  <span className="truncate">
                    {payment?.provider
                      ? `Secured by ${payment.provider.charAt(0).toUpperCase() + payment.provider.slice(1)}`
                      : "Payment Provider N/A"}
                  </span>

                  {payment?.provider && (
                    <ShieldCheck className="size-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                </span>
              </div>
            </div>

            {/* TRANSACTION & DATE */}
            {(payment?.transactionId || paidAt) && (
              <div className="mt-3 flex min-w-0 items-center justify-between gap-3 border-t border-border pt-2.5">
                {paidAt && (
                  <div className="flex shrink-0 items-center gap-1">
                    <CalendarDays className="size-3 shrink-0 text-text-secondary" />

                    <span className="whitespace-nowrap text-[9px] text-text-secondary min-[1280px]:text-[10px]">
                      {formatDate(paidAt)}
                    </span>
                  </div>
                )}

                {payment?.transactionId && (
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="shrink-0 text-[9px] text-text-secondary min-[1280px]:text-[10px]">
                      Transaction ID
                    </span>

                    <span className="min-w-0 grow truncate font-mono text-[9px] font-medium text-text-primary min-[1280px]:text-[10px]">
                      {payment.transactionId}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* PRICE BREAKDOWN */}
          <div className="flex min-w-0 flex-col justify-center gap-3 border-l border-border pl-5 xl:pl-7">
            {/* TAX, SHIPPING & DISCOUNT */}
            <div className="flex flex-col gap-2">
              {/* Tax */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-text-secondary min-[1280px]:text-xs">
                  Tax ({(taxRate * 100).toFixed(0)}%)
                </span>

                <span className="whitespace-nowrap text-[11px] font-medium text-text-primary min-[1280px]:text-xs">
                  {formatPrice(taxPrice ?? 0, 2)}
                </span>
              </div>

              {/* Shipping */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-text-secondary min-[1280px]:text-xs">
                  Shipping
                </span>

                <span
                  className={`whitespace-nowrap text-[11px] font-semibold min-[1280px]:text-xs ${
                    Number(shippingPrice) === 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-text-primary"
                  }`}
                >
                  {Number(shippingPrice) === 0
                    ? "Free"
                    : formatPrice(shippingPrice ?? 0, 2)}
                </span>
              </div>

              {/* Discount & Coupon */}
              {Number(totalDiscount) > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-[11px] text-text-secondary min-[1280px]:text-xs">
                      Discount
                    </span>

                    {coupon?.code && (
                      <span className="inline-flex min-w-0 items-center gap-1 rounded-md border border-emerald-500/15 bg-emerald-500/5 px-1.5 py-0.5 text-[9px] font-semibold leading-tight text-emerald-600 dark:text-emerald-400 min-[1280px]:text-[10px]">
                        <Tag className="size-2.5 shrink-0" />
                        <span className="truncate">{coupon.code}</span>
                        <span className="shrink-0 opacity-75">
                          {coupon.discount}%
                        </span>
                      </span>
                    )}
                  </div>

                  <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 min-[1280px]:text-xs">
                    -{formatPrice(totalDiscount, 2)}
                  </span>
                </div>
              )}
            </div>

            {/* GRAND TOTAL */}
            <div className="flex items-center justify-between gap-3 border-t border-dashed border-border pt-2.5">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-text-primary min-[1280px]:text-xs">
                  Grand Total
                </span>

                <span className="text-[9px] text-text-secondary/70 min-[1280px]:text-[10px]">
                  Including tax & shipping
                </span>
              </div>

              <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-primary min-[1280px]:text-lg">
                {formatPrice(finalPrice, 2)}
              </span>
            </div>
          </div>
        </div>

        {/* SMALL & MEDIUM SCREENS */}
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:hidden">
          {/* PAYMENT */}
          <div className="min-w-0 shrink">
            {/* HEADER */}
            <div className="mb-2.5 flex items-center gap-1.5 text-text-secondary">
              <CreditCard className="size-3 shrink-0 min-[400px]:size-3.5" />

              <span className="text-[10px] font-medium min-[375px]:text-[11px]">
                Payment
              </span>
            </div>

            <div className="space-y-2">
              {/* METHOD */}
              <div className="min-w-0">
                <p className="text-[9px] font-medium leading-none text-text-secondary min-[375px]:text-[10px]">
                  Method
                </p>

                <p className="mt-1 text-[10px] font-semibold leading-tight text-text-primary min-[375px]:text-[11px]">
                  {paymentMethod === "card"
                    ? "Card"
                    : paymentMethod === "cash_on_delivery"
                      ? "Cash on Delivery"
                      : paymentMethod === "online_payment"
                        ? "Online Payment"
                        : paymentMethod || "N/A"}
                </p>
              </div>

              {/* STATUS */}
              <div className="flex min-w-0 items-center justify-between gap-2">
                <span className="shrink-0 text-[9px] font-medium leading-none text-text-secondary min-[375px]:text-[10px]">
                  Status
                </span>

                <span
                  className={`max-w-full truncate rounded-full px-2 py-0.5 text-[8px] font-semibold capitalize leading-tight min-[375px]:text-[9px] ${paymentStyle}`}
                >
                  {paymentStatus || "Unknown"}
                </span>
              </div>

              {/* PROVIDER */}
              {payment?.provider && (
                <div className="flex min-w-0 items-center gap-1">
                  <ShieldCheck className="size-3 shrink-0 text-emerald-600 dark:text-emerald-400" />

                  <span className="truncate text-[9px] font-medium leading-tight text-text-secondary min-[375px]:text-[10px]">
                    {payment.provider.charAt(0).toUpperCase() +
                      payment.provider.slice(1)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* PRICE BREAKDOWN */}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 border-l border-border pl-3 min-[375px]:pl-4">
            {/* TAX, SHIPPING & DISCOUNT */}
            <div className="flex flex-col gap-1.5">
              {/* Tax */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-text-secondary min-[375px]:text-[11px]">
                  Tax ({(taxRate * 100).toFixed(0)}%)
                </span>

                <span className="whitespace-nowrap text-[10px] font-medium text-text-primary min-[375px]:text-[11px]">
                  {formatPrice(taxPrice ?? 0, 2)}
                </span>
              </div>

              {/* Shipping */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-text-secondary min-[375px]:text-[11px]">
                  Shipping
                </span>

                <span
                  className={`whitespace-nowrap text-[10px] font-semibold min-[375px]:text-[11px] ${
                    Number(shippingPrice) === 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-text-primary"
                  }`}
                >
                  {Number(shippingPrice) === 0
                    ? "Free"
                    : formatPrice(shippingPrice ?? 0, 2)}
                </span>
              </div>

              {/* Discount & Coupon */}
              {Number(totalDiscount) > 0 && (
                <div className="flex min-w-0 items-center justify-between gap-1">
                  <div className="flex min-w-0 items-center gap-1">
                    <span className="shrink-0 text-[10px] text-text-secondary min-[375px]:text-[11px]">
                      Discount
                    </span>

                    {coupon?.code && (
                      <span className="inline-flex min-w-0 items-center gap-0.5 rounded border border-emerald-500/15 bg-emerald-500/5 px-1 py-0.5 text-[8px] font-semibold leading-tight text-emerald-600 dark:text-emerald-400 min-[375px]:text-[9px]">
                        <Tag className="size-2 shrink-0" />

                        <span className="max-[440px]:hidden truncate">
                          {coupon.code}
                        </span>

                        <span className="max-[380px]:hidden shrink-0">
                          {coupon.discount}%
                        </span>
                      </span>
                    )}
                  </div>

                  <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 min-[375px]:text-[11px]">
                    -{formatPrice(totalDiscount, 2)}
                  </span>
                </div>
              )}
            </div>

            {/* TOTAL */}
            <div className="flex items-center justify-between gap-1.5 border-t border-dashed border-border pt-2">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="whitespace-nowrap text-[10px] font-semibold text-text-primary min-[375px]:text-[11px]">
                  Grand Total
                </span>

                <span className="text-[8px] leading-tight text-text-secondary/70 min-[375px]:text-[9px]">
                  Including tax & shipping
                </span>
              </div>

              <span className="shrink-0 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-primary min-[375px]:text-xs min-[400px]:text-[13px]">
                {formatPrice(finalPrice)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default React.memo(OrderCard);
