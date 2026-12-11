import React, { useMemo, useRef } from "react";
import { useDispatch } from "react-redux";

// Icons
import { Trash2, Minus, Plus } from "lucide-react";

// Components
import IconButton from "../../../../components/UI/IconButton";

// Thunks && Actions
import { changeCartItemQuantity } from "../../../../features/cart/thunks/changeCartItemQuantity";
import { removeFromCart } from "../../../../features/cart/thunks/removeFromCart";
import {
  optimisticClearFromCart,
  rollbackClearFromCart,
  optimisticChangeCartItemQuantity,
  rollbackChangeCartItemQuantity,
} from "../../../../features/cart/cartSlice";

// utils
import { queueCartRequest } from "../../../../features/cart/utils/cartQueue";

const CartItemCard = ({ product, quantity, variant }) => {
  const dispatch = useDispatch();
  const isRemovingRef = useRef(false);
  const quantitySnapshots = useRef(new Map());

  const productVariant = useMemo(() => {
    if (variant) {
      return product.variants?.find(
        (v) => v._id.toString() === variant.variantId.toString(),
      );
    } else {
      return null;
    }
  }, [product.variants, variant]);

  const image = variant?.image?.image_url || product?.productCover?.image_url;

  const price = variant?.price ?? product?.price;
  const priceAfterDiscount =
    variant?.priceAfterDiscount ?? product?.priceAfterDiscount;

  const hasDiscount = priceAfterDiscount < price;

  const totalPrice = priceAfterDiscount * quantity;

  const onRemove = async () => {
    if (isRemovingRef.current) return;

    isRemovingRef.current = true;

    try {
      dispatch(
        optimisticClearFromCart({
          productId: product._id,
          variantId: variant?.variantId,
        }),
      );

      await queueCartRequest(() =>
        dispatch(
          removeFromCart({
            productId: product._id,
            variantId: variant?.variantId,
          }),
        ).unwrap(),
      );
    } catch (error) {
      console.log(
        error?.message || "Failed to remove item from cart. Please try again.",
      );
      dispatch(rollbackClearFromCart({ product, variant, quantity }));
    }
  };

  const handleChangeQuantity = (type, variant = null) => {
    const productId = product._id.toString();

    const variantId = variant?.variantId || variant?._id || null;

    const key = `${productId}-${variantId || "default"}`;

    const previousQuantity = variant ? variant.quantity : quantity;

    const newQuantity =
      type === "increase" ? previousQuantity + 1 : previousQuantity - 1;

    if (newQuantity < 1) return;

    // Save original quantity
    if (!quantitySnapshots.current.has(key)) {
      quantitySnapshots.current.set(key, previousQuantity);
    }

    const payload = {
      productId,
      quantity: newQuantity,
      ...(variantId && { variantId }),
    };

    dispatch(optimisticChangeCartItemQuantity(payload));

    return queueCartRequest(async () => {
      try {
        await dispatch(changeCartItemQuantity(payload)).unwrap();
      } catch (error) {
        const originalQuantity = quantitySnapshots.current.get(key);

        if (originalQuantity !== undefined) {
          dispatch(
            rollbackChangeCartItemQuantity({
              productId,
              previousQuantity: originalQuantity,
              ...(variantId && { variantId }),
            }),
          );
        }

        console.log(
          error?.message || "Failed to update item quantity. Please try again.",
        );
      }
    });
  };

  return (
    <article className="min-w-0 group rounded-lg border border-border bg-bg-surface p-3 shadow transition-shadow hover:shadow-sm min-[400px]:p-3.5 sm:p-4 sm:rounded-xl">
      {/* Product Information */}
      <div className="flex min-w-0 gap-2.5 min-[400px]:gap-3 sm:gap-4">
        {/* Product Image */}
        <div className="relative flex aspect-square w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border ring-2 ring-offset-2 ring-offset-bg-surface ring-primary/15 dark:ring-primary bg-white min-[360px]:w-[88px] min-[400px]:w-[100px] sm:w-28">
          <img
            src={image}
            alt={product?.name}
            className="size-full object-contain p-1 min-[400px]:p-1.5 group-hover:scale-105 transition-transform duration-300 will-change-transform"
          />

          <div className="absolute size-full inset-0 dark:bg-black/15" />

          {hasDiscount && (
            <span className="absolute left-0 top-0 rounded-br-md bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white min-[400px]:text-[10px]">
              SALE
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex min-w-0 grow flex-col">
          {/* Title & Remove */}
          <div className="flex min-w-0 items-start gap-1.5 min-[400px]:gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-2 break-words text-xs font-semibold leading-snug text-text-primary min-[400px]:text-sm sm:text-base">
                {product?.name}
              </h3>

              <p className="mt-1.5 break-all text-[9px] text-text-muted min-[400px]:text-[10px] sm:text-xs">
                SKU: {product?.sku}
              </p>
            </div>

            <IconButton
              type="button"
              onClick={onRemove}
              className="!size-7 !shrink-0 !rounded-full !text-secondary/60 dark:!text-secondary/75 hover:!bg-danger/10 hover:!border-danger/10 hover:!text-danger/80 min-[400px]:!size-8"
              aria-label="Remove item"
              icon={
                <Trash2
                  className="size-4 min-[400px]:size-[17px]"
                  strokeWidth={1.8}
                />
              }
            />
          </div>

          {/* Variant Details */}
          {variant && (
            <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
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

          {/* Price */}
          <div className="mt-auto min-w-0 pt-2">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="text-xs font-bold tabular-nums text-primary min-[400px]:text-sm sm:text-base">
                EGP {priceAfterDiscount?.toLocaleString("en-US")}
              </span>

              {hasDiscount && (
                <span className="text-[10px] text-text-muted line-through min-[400px]:text-xs">
                  EGP {price?.toLocaleString("en-US")}
                </span>
              )}
            </div>

            {hasDiscount && (
              <p className="mt-0.5 text-[9px] font-medium text-success min-[400px]:text-[10px]">
                You save EGP{" "}
                {(price - priceAfterDiscount).toLocaleString("en-US")}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-border/80 min-[400px]:my-3.5" />

      {/* Quantity & Total */}
      <div className="flex min-w-0 items-end justify-between gap-2 min-[400px]:gap-3 -mt-1">
        {/* Quantity Controls */}
        <div className="min-w-0">
          <p className="mb-1.5 text-[10px] font-medium text-text-muted min-[400px]:text-xs">
            Quantity
          </p>

          <div className="flex h-8 w-fit max-w-full items-center overflow-hidden rounded-lg border border-border">
            <IconButton
              type="button"
              disabled={quantity <= 1}
              onClick={() => handleChangeQuantity("decrease", variant)}
              className="!size-7 !shrink-0 items-center justify-center text-text-secondary transition-colors hover:bg-bg-primary min-[400px]:!size-8"
              aria-label="Decrease quantity"
              icon={
                <Minus className="!size-3 min-[400px]:!size-3.5 sm:!size-4" />
              }
            />

            <span className="min-w-7 px-1 text-center text-xs font-semibold tabular-nums text-text-primary">
              {quantity}
            </span>

            <IconButton
              type="button"
              disabled={
                productVariant
                  ? productVariant.quantity <= variant.quantity
                  : product.stock <= quantity
              }
              onClick={() => handleChangeQuantity("increase", variant)}
              className="!size-7 !shrink-0 items-center justify-center text-text-secondary transition-colors hover:bg-bg-primary min-[400px]:!size-8"
              aria-label="Increase quantity"
              icon={
                <Plus className="!size-3 min-[400px]:!size-3.5 sm:!size-4" />
              }
            />
          </div>
        </div>

        {/* Item Total */}
        <div className="min-w-0 text-right">
          <p className="mb-1.5 text-[10px] font-medium text-text-muted min-[400px]:text-xs">
            Item Total
          </p>

          <p className="break-words text-xs font-bold tabular-nums text-text-primary/95 min-[400px]:text-sm sm:text-base">
            EGP {totalPrice.toLocaleString("en-US")}
          </p>
        </div>
      </div>
    </article>
  );
};

export default React.memo(CartItemCard);
