import React, { useState, useMemo } from "react";
import { useDispatch, useSelector, useStore } from "react-redux";

// Icons
import { Heart, Minus, Plus, ShoppingCart, PackageCheck } from "lucide-react";

// Components
import IconButton from "@mui/material/IconButton";
import Button from "../../../components/UI/Button";

// Thunks and actions
import { addToCart } from "../../../features/cart/thunks/addToCart";
import { optimisticToggleWishlist } from "../../../features/wishlist/wishlistSlice";
import { addToWishlist } from "../../../features/wishlist/thunks/addToWishlist";
import { deleteFromWishlist } from "../../../features/wishlist/thunks/deleteFromWishlist";

import {
  optimisticAddToCart,
  rollbackAddToCart,
} from "../../../features/cart/cartSlice";

// Utils
import { queueWishlistRequest } from "../../../features/wishlist/utils/wishlistQueue";
import { queueCartRequest } from "../../../features/cart/utils/cartQueue";
import { formatPrice } from "../../../utils/formatPrice";

// toast
import { toast } from "react-toastify";

const ProductInformation = ({
  product,
  mainSwiper,
  uniqueImages,
  initialVariant,
  setInitialVariant,
}) => {
  const dispatch = useDispatch();
  const store = useStore();

  const { cart } = useSelector((store) => store.cart);
  const { wishlist } = useSelector((store) => store.wishlist);
  const { isAuthenticated } = useSelector((store) => store.auth);

  const isFavorite = useMemo(
    () => wishlist.some((item) => item._id === product._id),
    [product._id, wishlist],
  );

  const hasVariants = useMemo(
    () => product?.variants?.length > 0,
    [product.variants],
  );

  const [quantity, setQuantity] = useState(1);

  const colors = useMemo(
    () => [
      ...new Map(
        product?.variants
          ?.filter((variant) => variant.color?.color)
          .map((variant) => [variant.color.color, variant.color]),
      ).values(),
    ],
    [product.variants],
  );

  const sizes = useMemo(
    () => [
      ...new Set(
        product?.variants
          ?.filter((variant) => variant.size)
          .map((variant) => variant.size),
      ),
    ],
    [product.variants],
  );

  const selectedVariant = useMemo(() => {
    return (
      product?.variants?.find(
        (variant) =>
          variant.color?.color === initialVariant.color &&
          variant.size === initialVariant.size,
      ) || null
    );
  }, [product.variants, initialVariant.color, initialVariant.size]);

  const hasDiscount = useMemo(() => {
    return (
      (selectedVariant?.priceAfterDiscount ?? product.priceAfterDiscount) <
      (selectedVariant?.price ?? product.price)
    );
  }, [product.price, product.priceAfterDiscount, selectedVariant]);

  const discountPercentage = useMemo(() => {
    if (!hasDiscount) return 0;

    const price = selectedVariant?.price ?? product.price;
    const priceAfterDiscount =
      selectedVariant?.priceAfterDiscount ?? product.priceAfterDiscount;

    return Math.round(((price - priceAfterDiscount) / price) * 100 * 10) / 10;
  }, [hasDiscount, product.price, product.priceAfterDiscount, selectedVariant]);

  const handleVariantChange = (color, size) => {
    let variant = null;

    if (initialVariant.color !== color) {
      variant = product.variants.find(
        (variant) => variant.color?.color === color && variant.quantity > 0,
      );
    } else if (initialVariant.size !== size) {
      variant = product.variants.find(
        (variant) => variant.size === size && variant.quantity > 0,
      );
    }

    if (!variant) return;

    setInitialVariant({
      color: variant.color?.color,
      size: variant.size,
    });
    setQuantity(1);

    const imageIndex = uniqueImages.findIndex(
      (item) => item.variant?._id === variant._id,
    );

    if (imageIndex !== -1) {
      mainSwiper?.slideToLoop(imageIndex);
    }
  };

  const handleAddToCart = async () => {
    let optimisticUpdated = false;
    const cartRevision = store.getState().cart.cartRevision || 0;
    let payload;

    try {
      if (!isAuthenticated) {
        throw new Error("Please login to add products to your cart.");
      }

      if (hasVariants && !selectedVariant) {
        throw new Error("Please select a variant before adding to cart.");
      }

      const stock = hasVariants ? selectedVariant.quantity : product.stock;

      const productInCart = cart?.cartItems.find(
        (item) => item.product._id === product._id,
      );

      const currentQuantity = hasVariants
        ? productInCart?.variants.find(
            (item) => item.variantId === selectedVariant._id,
          )?.quantity || 0
        : productInCart?.quantity || 0;

      if (currentQuantity + quantity > stock) {
        throw new Error("Not enough stock available.");
      }

      payload = {
        productId: product._id,
        quantity,
        ...(hasVariants && {
          variants: [
            {
              variantId: selectedVariant._id,
              quantity,
            },
          ],
        }),
      };

      dispatch(
        optimisticAddToCart({
          product,
          quantity,
          ...(hasVariants && {
            variants: [
              {
                variant: selectedVariant,
                quantity,
              },
            ],
          }),
          cartRevision,
        }),
      );

      optimisticUpdated = true;
      toast.success(`"${product.name}" added to cart`);

      await queueCartRequest(() =>
        dispatch(addToCart({ ...payload, revision: cartRevision })).unwrap(),
      );
    } catch (error) {
      console.error("Add to cart failed:", error);

      if (optimisticUpdated) {
        dispatch(
          rollbackAddToCart({
            productId: payload.productId,
            quantity: payload.quantity,
            ...(hasVariants && {
              variants: [
                {
                  variant: {
                    variantId: selectedVariant._id,
                  },
                  quantity,
                },
              ],
            }),
          }),
        );
      }

      toast.dismiss();
      toast.clearWaitingQueue();
      toast.error(error?.message || "Failed to add to cart. Please try again.");
    }
  };

  const handleWishlist = async () => {
    let optimisticUpdated = false;

    try {
      if (!isAuthenticated) {
        throw new Error("Please login to manage your wishlist.");
      }

      const exists = wishlist.some((item) => item._id === product._id);

      dispatch(
        optimisticToggleWishlist({
          productId: product._id,
          product: product,
        }),
      );
      optimisticUpdated = true;

      if (exists) {
        toast.success(`"${product.name}" removed from wishlist`);
        await queueWishlistRequest(() =>
          dispatch(deleteFromWishlist(product._id)),
        );
      } else {
        toast.success(`"${product.name}" added to wishlist`);
        await queueWishlistRequest(() => dispatch(addToWishlist(product._id)));
      }
    } catch (error) {
      console.error("Wishlist update failed:", error);

      if (optimisticUpdated) {
        dispatch(
          optimisticToggleWishlist({
            productId: product._id,
            product,
          }),
        );
      }

      toast.dismiss();
      toast.clearWaitingQueue();
      toast.error(
        error?.message || "Failed to update wishlist. Please try again.",
      );
    }
  };

  return (
    <div className="flex flex-col overflow-hidden">
      <div className="mt-1.5 lg:mt-5">
        {/* PRICE & STOCK */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
          {/* PRICE */}
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            {/* CURRENT PRICE */}
            <span className="text-sm font-bold leading-none tracking-tight text-text-primary min-[375px]:text-base min-[400px]:text-lg sm:text-xl lg:text-[22px]">
              {formatPrice(
                selectedVariant?.priceAfterDiscount ??
                  product.priceAfterDiscount,
              )}
            </span>

            {hasDiscount && (
              <>
                {/* ORIGINAL PRICE */}
                <span className="text-[9px] font-medium leading-none text-text-secondary/80 line-through min-[375px]:text-[10px] min-[400px]:text-xs sm:text-sm">
                  {formatPrice(selectedVariant?.price ?? product.price)}
                </span>

                {/* DISCOUNT BADGE */}
                <span className="inline-flex shrink-0 items-center rounded-md bg-danger/10 px-1.5 py-1 text-[8px] font-bold leading-none text-danger min-[375px]:text-[9px] min-[400px]:text-[10px] sm:px-2 sm:py-1.5 sm:text-xs">
                  -{discountPercentage}%
                </span>
              </>
            )}
          </div>

          {/* STOCK STATUS */}
          <div
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 ${
              (selectedVariant?.quantity ?? product?.stock) > 0
                ? "border-success/20 bg-success/5 text-success"
                : "border-danger/20 bg-danger/5 text-danger"
            }`}
          >
            <span
              className={`size-1.5 shrink-0 rounded-full ${
                (selectedVariant?.quantity ?? product?.stock) > 0
                  ? "bg-success"
                  : "bg-danger"
              }`}
            />

            <span className="whitespace-nowrap text-[9px] font-semibold leading-none min-[375px]:text-[10px] sm:text-xs">
              {(selectedVariant?.quantity ?? product?.stock) > 0
                ? "In Stock"
                : "Out of Stock"}
            </span>
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-3 text-xs leading-[1.65] text-text-secondary sm:mt-4 sm:text-sm sm:leading-relaxed">
          {product?.shortDescription || product?.description}
        </p>

        {/* Variants */}
        {product?.variants?.length > 0 && (
          <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4.5">
            {/* Colors */}
            {colors.length > 0 && (
              <div className="min-w-0">
                {/* Header */}
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
                  <h3 className="text-xs font-bold text-text-primary sm:text-sm">
                    Color
                  </h3>

                  <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary sm:text-xs">
                    {initialVariant.color}
                  </span>
                </div>

                {/* Color Options */}
                <div className="flex min-w-0 flex-wrap justify-start gap-2 px-0.5">
                  {colors.map((color) => {
                    const isAvailable = product.variants.some(
                      (variant) =>
                        variant.color?.color === color.color &&
                        variant.quantity > 0,
                    );

                    const isSelected = initialVariant.color === color.color;

                    return (
                      <button
                        key={color.color}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() =>
                          handleVariantChange(color.color, initialVariant.size)
                        }
                        aria-label={color.color}
                        aria-pressed={isSelected}
                        className={`group inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[10px] font-semibold transition-all duration-200 active:scale-[0.97] min-[400px]:gap-2.5 min-[400px]:px-3 min-[400px]:text-xs sm:min-h-10 sm:px-3.5
                          ${
                            isSelected
                              ? "border-primary/40 bg-primary/10 text-primary shadow dark:bg-primary/15"
                              : "border-border bg-surface/60 text-text-secondary hover:border-primary/30 hover:bg-primary/5 hover:text-text-primary dark:hover:bg-primary/10"
                          }
                          disabled:cursor-not-allowed disabled:opacity-40
                        `}
                      >
                        {/* Color Preview */}
                        <span
                          className={`size-4 shrink-0 rounded-full transition-shadow duration-200 sm:size-[18px]
                            ${
                              isSelected
                                ? "ring-2 ring-primary/30 ring-offset-2 ring-offset-bg-surface"
                                : "ring-1 ring-black/10 dark:ring-white/15"
                            }
                          `}
                          style={{ backgroundColor: color.hex }}
                        />

                        {/* Color Name */}
                        <span className="whitespace-nowrap">{color.color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            {sizes.length > 0 && (
              <div className="min-w-0">
                {/* Header */}
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
                  <h3 className="text-xs font-bold text-text-primary sm:text-sm">
                    Size
                  </h3>

                  <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary sm:text-xs">
                    {initialVariant.size}
                  </span>
                </div>

                {/* Size Options */}
                <div className="flex min-w-0 flex-wrap justify-start gap-2 px-0.5">
                  {sizes.map((size) => {
                    const isAvailable = product.variants.some(
                      (variant) =>
                        (!colors.length ||
                          variant.color?.color === initialVariant.color) &&
                        variant.size === size &&
                        variant.quantity > 0,
                    );

                    const isSelected = initialVariant.size === size;

                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() =>
                          handleVariantChange(initialVariant.color, size)
                        }
                        aria-label={`Size ${size}`}
                        aria-pressed={isSelected}
                        className={`group inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-2.5 py-1.5 text-[10px] font-semibold transition-all duration-200 active:scale-[0.97] min-[400px]:gap-2.5 min-[400px]:px-3 min-[400px]:text-xs sm:min-h-10 sm:px-3.5
                          ${
                            isSelected
                              ? "border-primary/40 bg-primary/10 text-primary shadow dark:bg-primary/15"
                              : "border-border bg-surface/60 text-text-secondary hover:border-primary/30 hover:bg-primary/5 hover:text-text-primary dark:hover:bg-primary/10"
                          }
                          disabled:cursor-not-allowed disabled:opacity-40
                        `}
                      >
                        <span className="whitespace-nowrap">{size}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selected Variant */}
            {selectedVariant && (
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/60 p-2.5 min-[400px]:gap-2.5 sm:flex-nowrap sm:p-3">
                {/* Variant Information */}
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <PackageCheck className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-medium leading-tight text-text-secondary min-[400px]:text-[10px]">
                      Your Selection
                    </p>

                    <p className="mt-0.5 truncate text-[10px] font-semibold leading-tight text-text-primary min-[400px]:text-[11px] sm:text-xs">
                      {[
                        selectedVariant.color?.color,
                        selectedVariant.size,
                        selectedVariant.storage,
                        selectedVariant.material,
                      ]
                        .filter(Boolean)
                        .join(" / ")}
                    </p>
                  </div>
                </div>

                {/* Availability */}
                <div
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 ${
                    selectedVariant.quantity > 0
                      ? "bg-success/10 text-success"
                      : "bg-danger/10 text-danger"
                  }`}
                >
                  <span
                    className={`size-1.5 shrink-0 rounded-full ${
                      selectedVariant.quantity > 0 ? "bg-success" : "bg-danger"
                    }`}
                  />

                  <span className="whitespace-nowrap text-[10px] font-semibold leading-none min-[400px]:text-[11px]">
                    {selectedVariant.quantity > 0
                      ? `${selectedVariant.quantity} Available`
                      : "Out of Stock"}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quantity */}
        <div className="mt-6 flex min-w-0 flex-nowrap items-center justify-between gap-2 min-[400px]:gap-3 sm:mt-7">
          {/* Label */}
          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-bold text-text-primary sm:text-sm">
              Quantity
            </h3>

            <p className="mt-0.5 text-[9px] leading-relaxed text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
              Choose how many items you need
            </p>
          </div>

          {/* Quantity Counter */}
          <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-border bg-surface shadow">
            {/* Decrease */}
            <Button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
              variant="custom"
              aria-label="Decrease quantity"
              className="!flex !size-8 !min-w-0 !shrink-0 !items-center !justify-center !rounded-none !border-0 !bg-bg-hover !p-0 !text-text-primary transition-colors hover:!bg-border active:!scale-95 disabled:!cursor-not-allowed disabled:!opacity-40 sm:!size-9"
            >
              <Minus
                size={14}
                strokeWidth={2.2}
                className="!block !shrink-0 !text-text-primary"
              />
            </Button>

            {/* Value */}
            <span className="flex h-8 min-w-10 items-center justify-center border-x border-border bg-surface px-1.5 text-xs font-bold tabular-nums text-text-primary min-[400px]:min-w-12 min-[400px]:px-2 sm:h-9 sm:min-w-14 sm:text-sm">
              {quantity}
            </span>

            {/* Increase */}
            <Button
              type="button"
              onClick={() =>
                setQuantity((prev) =>
                  Math.min(
                    selectedVariant?.quantity ?? product?.stock,
                    prev + 1,
                  ),
                )
              }
              disabled={
                quantity >= (selectedVariant?.quantity ?? product?.stock)
              }
              variant="custom"
              aria-label="Increase quantity"
              className="!flex !size-8 !min-w-0 !shrink-0 !items-center !justify-center !rounded-none !border-0 !bg-bg-hover !p-0 !text-text-primary transition-colors hover:!bg-border active:!scale-95 disabled:!cursor-not-allowed disabled:!opacity-40 sm:!size-9"
            >
              <Plus
                size={14}
                strokeWidth={2.2}
                className="!block !shrink-0 !text-text-primary"
              />
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex min-w-0 items-center gap-2 pb-1 min-[400px]:gap-2.5 sm:mt-7 sm:gap-3">
          {/* Add to Cart */}
          <Button
            type="button"
            variant="contained"
            startIcon={<ShoppingCart strokeWidth={2} />}
            iconSize={18}
            onClick={handleAddToCart}
            disabled={product?.stock <= 0}
            className="!h-10 !min-w-0 !flex-1 !px-2 !text-xs hover:!shadow-md active:!scale-[0.98] min-[400px]:!px-3 sm:!h-11 sm:!text-sm"
          >
            {product?.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </Button>

          {/* Wishlist */}
          <IconButton
            type="button"
            aria-label="Toggle wishlist"
            onClick={(e) => handleWishlist(e, product._id)}
            className={`!flex !size-10 !shrink-0 !items-center !justify-center !rounded-full !bg-bg-surface/55 !shadow !transition hover:!scale-105 dark:!bg-bg-surface sm:!size-11 ${
              isFavorite
                ? "!text-danger"
                : "!text-text-secondary hover:!text-danger"
            }`}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </IconButton>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductInformation);
