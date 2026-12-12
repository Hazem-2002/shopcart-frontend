import React, { useCallback, useState } from "react";
import { useSelector, useDispatch, useStore } from "react-redux";

// Components
import Button from "../../../components/UI/Button";

// Thunks && Actions
import { addWishlistToCart } from "../../../features/cart/thunks/addWishlistToCart";
import { optimisticToggleWishlist } from "../../../features/wishlist/wishlistSlice";
import { clearWishlist } from "../../../features/wishlist/thunks/clearWishlist";
import {
  optimisticAddToCart,
  rollbackAddToCart,
} from "../../../features/cart/cartSlice";

// Icons
import { Heart, ShoppingCart, Trash2, ArrowUpRight } from "lucide-react";

// utils
import {
  queueWishlistRequest,
  getWishlistQueueLength,
} from "../../../features/wishlist/utils/wishlistQueue";
import { queueCartRequest } from "../../../features/cart/utils/cartQueue";

// Toast
import { toast } from "react-toastify";

const WishlistHeader = () => {
  const dispatch = useDispatch();
  const store = useStore();
  const { wishlist, count } = useSelector((store) => store.wishlist);
  const [loading, setLoading] = useState(false);

  const handleClearWishlist = async () => {
    const previousWishlist = [...wishlist];
    try {
      wishlist.forEach((product) => {
        dispatch(optimisticToggleWishlist({ productId: product._id, product }));
      });

      toast.dismiss();
      toast.clearWaitingQueue();

      toast.success("Wishlist cleared successfully");

      await queueWishlistRequest(() => dispatch(clearWishlist()).unwrap());
    } catch (error) {
      previousWishlist.forEach((product) => {
        dispatch(optimisticToggleWishlist({ productId: product._id, product }));
      });

      toast.dismiss();
      toast.clearWaitingQueue();
      toast.error(
        error?.message || "Failed to clear wishlist. Please try again.",
      );
    }
  };

  const waitForCartQueue = useCallback(async () => {
    while (getWishlistQueueLength() > 0) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }, []);

  const handleAddAllToCart = async () => {
    if (getWishlistQueueLength() > 0) {
      setLoading(true);
    }

    await waitForCartQueue();

    setLoading(false);

    toast.dismiss();
    toast.clearWaitingQueue();

    const latestWishlist = store.getState().wishlist.wishlist;

    const optimisticUpdated = new Map(
      latestWishlist.map((product) => [product._id, false]),
    );

    const cartItems = store.getState().cart.cart?.cartItems || [];
    const cartRevision = store.getState().cart.cartRevision || 0;
    const quantity = 1;

    try {
      latestWishlist.forEach((product) => {
        const isProductInCart = cartItems.findIndex(
          (cartItem) =>
            cartItem.product._id.toString() === product._id.toString(),
        );

        const stock = product.stock;
        const hasVariants = product.variants?.length > 0;

        let selectedVariant = null;

        if (hasVariants) {
          const cartItemVariants =
            isProductInCart === -1
              ? []
              : cartItems[isProductInCart].variants || [];

          const availableVariants = product.variants.map((item) => {
            const cartQuantity =
              cartItemVariants.find(
                (cartVariant) =>
                  cartVariant.variantId.toString() === item._id.toString(),
              )?.quantity || 0;

            return {
              ...item,
              variantId: item._id,
              availableQuantity: item.quantity - cartQuantity,
              cartQuantity,
            };
          });

          selectedVariant = availableVariants.length
            ? availableVariants.reduce((max, current) =>
                current.availableQuantity > max.availableQuantity
                  ? current
                  : max,
              )
            : null;
        }

        const currentQuantity = hasVariants
          ? selectedVariant.cartQuantity
          : cartItems[isProductInCart]?.quantity || 0;

        if (hasVariants) {
          if (quantity > selectedVariant.availableQuantity) {
            toast.error(`"${product.name}": Not enough stock available.`);
            return;
          }
        } else if (currentQuantity + quantity > stock) {
          toast.error(`"${product.name}": Not enough stock available.`);
          return;
        }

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

        optimisticUpdated.set(product._id, {
          quantity,
          ...(hasVariants && {
            variants: [
              {
                variant: selectedVariant,
                quantity,
              },
            ],
          }),
        });

        toast.success(`"${product.name}" added to cart`);
      });

      await queueCartRequest(() =>
        dispatch(addWishlistToCart({ revision: cartRevision })).unwrap(),
      );
    } catch (error) {
      console.error("Add to cart failed:", error);

      optimisticUpdated.forEach((updated, productId) => {
        if (updated) {
          dispatch(
            rollbackAddToCart({
              productId,
              quantity: updated.quantity,
              variants: updated.variants,
            }),
          );
        }
      });
      toast.dismiss();
      toast.clearWaitingQueue();
      toast.error(error?.message || "Failed to add to cart. Please try again.");
    }
  };

  return (
    <section className="rounded-xl border border-border bg-bg-surface p-3.5 shadow sm:p-5">
      {/* Header Top */}
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
        {/* Wishlist Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[400px]:size-10 sm:size-11 sm:rounded-xl">
          <Heart
            className="size-[18px] min-[400px]:size-5 sm:size-[21px]"
            strokeWidth={2}
          />
        </div>

        {/* Heading */}
        <div className="min-w-0 grow">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <h1 className="truncate text-[15px] font-bold tracking-tight text-text-primary min-[400px]:text-base sm:text-xl">
              My Wishlist
            </h1>

            {/* Wishlist Count */}
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-primary/15 bg-primary/5 px-2 py-1 text-primary min-[400px]:gap-1.5 min-[400px]:px-2.5">
              <Heart
                className="size-3 min-[400px]:size-3.5"
                strokeWidth={2.2}
              />

              <span className="text-[10px] font-semibold tabular-nums min-[400px]:text-xs">
                {count}
              </span>

              <span className="text-[10px] font-medium min-[400px]:text-xs">
                {count === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>

          <p className="mt-0.5 text-[10px] leading-relaxed text-text-muted min-[400px]:text-[11px] sm:text-sm">
            Your favorite picks, all in one place.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-3.5 border-t border-border/80 sm:my-4" />

      {/* Header Bottom */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        {/* Collection Info */}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-text-primary sm:text-sm">
            Your Saved Collection
          </p>

          <p className="mt-0.5 text-[10px] leading-relaxed text-text-muted min-[400px]:text-[11px] sm:text-xs">
            Keep track of the products you love.
          </p>
        </div>

        {/* Actions */}
        <div className="flex w-full shrink-0 gap-2 sm:w-auto sm:gap-2.5">
          {/* Clear Wishlist */}
          <Button
            type="button"
            disabled={!count}
            variant="outlined"
            startIcon={<Trash2 strokeWidth={2} />}
            className="!h-9 !min-w-0 !grow !shrink-0 !whitespace-nowrap !border-danger/30 !bg-danger/5 !text-danger hover:!border-danger/50 hover:!bg-danger/10 hover:!text-danger"
            onClick={handleClearWishlist}
          >
            <span className="sm:hidden">Clear</span>
            <span className="hidden sm:inline">Clear Wishlist</span>
          </Button>

          {/* Add All to Cart */}
          <Button
            type="button"
            disabled={!count}
            variant="contained"
            startIcon={<ShoppingCart strokeWidth={2} />}
            endIcon={<ArrowUpRight strokeWidth={2} />}
            className="!min-w-0 !grow !shrink-0 !whitespace-nowrap"
            onClick={handleAddAllToCart}
            loading={loading}
          >
            <span className="sm:hidden">Add All</span>
            <span className="hidden sm:inline">Add All to Cart</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default React.memo(WishlistHeader);
