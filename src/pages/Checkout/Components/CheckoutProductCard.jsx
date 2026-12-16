import React from "react";

// Utils
import { formatPrice } from "../../../utils/formatPrice";

const CheckoutProductCard = ({ product, quantity = 1, variant = null }) => {
  if (!product) return null;

  const image = variant?.image?.image_url || product?.productCover?.image_url;

  const price = variant?.price ?? product?.price ?? 0;

  const priceAfterDiscount =
    variant?.priceAfterDiscount ?? product?.priceAfterDiscount ?? price;

  const hasDiscount = priceAfterDiscount < price;

  const totalPrice = priceAfterDiscount * quantity;

  return (
    <article className="group flex min-w-0 gap-3 border-b border-border py-3.5 min-[400px]:gap-3.5 min-[400px]:py-4 sm:gap-4 sm:py-5 last:border-0">
      {/* Product Image */}
      <div className="relative flex aspect-square size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border ring-2 ring-offset-2 ring-offset-bg-surface ring-primary/15 dark:ring-primary bg-white min-[400px]:size-[84px] sm:size-24">
        <img
          src={image}
          alt={product?.name}
          className="size-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-105 min-[400px]:p-3 sm:p-3.5"
        />

        <div className="absolute inset-0 size-full dark:bg-black/15" />

        {hasDiscount && (
          <span className="absolute left-0 top-0 rounded-br-md bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white min-[400px]:text-[10px]">
            SALE
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 grow flex-col justify-between gap-2">
        {/* Name & SKU */}
        <div className="min-w-0">
          <h3 className="line-clamp-2 break-words text-xs font-semibold leading-snug text-text-primary min-[400px]:text-sm sm:text-base">
            {product.name}
          </h3>

          {product?.sku && (
            <p className="mt-1.5 text-[9px] text-text-muted min-[400px]:text-[10px] sm:text-xs">
              SKU: {product.sku}
            </p>
          )}

          {/* Variant Details */}
          {variant && (
            <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
              {variant?.color?.color && (
                <div className="flex min-w-0 items-center gap-1.5">
                  <span
                    className="size-2.5 shrink-0 rounded-full border border-white ring-1 ring-offset-[0.5px] sm:size-3"
                    style={{
                      backgroundColor: variant.color.hex,
                      "--tw-ring-color": variant.color.hex,
                    }}
                  />

                  <span className="truncate text-[10px] leading-5 font-medium text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                    {variant.color.color}
                  </span>
                </div>
              )}

              {variant?.size && (
                <div className="flex min-w-0 items-center gap-1">
                  <span className="text-[10px] leading-none text-text-muted min-[400px]:text-[11px] sm:text-xs">
                    Size
                  </span>

                  <span className="text-[10px] leading-none font-medium text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                    {variant.size}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Price & Quantity */}
        <div className="min-w-0">
          {/* Unit Price */}
          <div className="flex justify-between items-center min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-xs font-bold tabular-nums text-primary min-[400px]:text-sm sm:text-base">
                {formatPrice(priceAfterDiscount)}
              </span>

              {hasDiscount && (
                <span className="text-[10px] text-text-muted line-through min-[400px]:text-xs">
                  {formatPrice(price)}
                </span>
              )}
            </div>

            <p className="text-[10px] text-text-muted min-[400px]:text-[11px]">
              Qty: {quantity}
            </p>
          </div>

          {/* Quantity & Total */}
          <div className="shrink-0 text-right ml-auto">
            <p className="mt-0.5 text-xs font-bold tabular-nums text-text-primary min-[400px]:text-sm sm:text-base">
              {formatPrice(totalPrice)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default React.memo(CheckoutProductCard);
