import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

// Icons
import { ShoppingCart, Package, Trash2, ArrowRight } from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

// Thunks && Actions
import { clearCart } from "../../../features/cart/thunks/clearCart";
import {
  optimisticClearFromCart,
  rollbackClearFromCart,
} from "../../../features/cart/cartSlice";

// utils
import { queueCartRequest } from "../../../features/cart/utils/cartQueue";

// Toast
import { toast } from "react-toastify";

const CartHeader = ({ count = 0 }) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  const handleClearCart = async () => {
    const previousCartItems = (cart?.cartItems || []).map((item) => ({
      ...item,
      variants: item.variants?.map((variant) => ({ ...variant })) || [],
    }));

    try {
      previousCartItems.forEach((item) => {
        if (item.variants.length > 0) {
          item.variants.forEach((variant) => {
            dispatch(
              optimisticClearFromCart({
                productId: item.product._id,
                variantId: variant.variantId,
              }),
            );
          });
        } else {
          dispatch(
            optimisticClearFromCart({
              productId: item.product._id,
            }),
          );
        }
      });

      toast.dismiss();
      toast.clearWaitingQueue();
      toast.success("Cart cleared successfully");

      await queueCartRequest(() => dispatch(clearCart()).unwrap());
    } catch (error) {
      console.error("Error clearing cart:", error);

      previousCartItems.forEach((item) => {
        if (item.variants.length > 0) {
          item.variants.forEach((variant) => {
            dispatch(
              rollbackClearFromCart({
                product: item.product,
                variant,
                quantity: variant.quantity,
              }),
            );
          });
        } else {
          dispatch(
            rollbackClearFromCart({
              product: item.product,
              quantity: item.quantity,
            }),
          );
        }

        toast.dismiss();
        toast.clearWaitingQueue();
        toast.error(
          error?.message || "Failed to clear cart. Please try again.",
        );
      });
    }
  };

  return (
    <section className="rounded-xl border border-border bg-bg-surface p-3.5 shadow sm:p-5">
      {/* Header Top */}
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
        {/* Cart Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[400px]:size-10 sm:size-11 sm:rounded-xl">
          <ShoppingCart
            className="size-[18px] min-[400px]:size-5 sm:size-[21px]"
            strokeWidth={2}
          />
        </div>

        {/* Heading */}
        <div className="min-w-0 grow">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <h1 className="truncate text-[15px] font-bold tracking-tight text-text-primary min-[400px]:text-base sm:text-xl">
              My Shopping Cart
            </h1>

            {/* Cart Count */}
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-primary/15 bg-primary/5 px-2 py-1 text-primary min-[400px]:gap-1.5 min-[400px]:px-2.5">
              <Package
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
            Review your selected items before proceeding to checkout.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-3.5 border-t border-border/80 sm:my-4" />

      {/* Header Bottom */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        {/* Cart Info */}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-text-primary sm:text-sm">
            Your Shopping Bag
          </p>

          <p className="mt-0.5 text-[10px] leading-relaxed text-text-muted min-[400px]:text-[11px] sm:text-xs">
            Manage your items and get ready for checkout.
          </p>
        </div>

        {/* Actions */}
        <div className="flex w-full shrink-0 gap-2 sm:w-auto sm:gap-2.5">
          {/* Clear Cart */}
          <Button
            type="button"
            disabled={!count}
            variant="outlined"
            startIcon={<Trash2 strokeWidth={2} />}
            className="!h-9 !min-w-0 !grow !shrink-0 !whitespace-nowrap !border-danger/30 !bg-danger/5 !text-danger hover:!border-danger/50 hover:!bg-danger/10 hover:!text-danger"
            onClick={handleClearCart}
          >
            <span className="sm:hidden">Clear</span>
            <span className="hidden sm:inline">Clear Cart</span>
          </Button>

          {/* Continue Shopping */}
          <Button
            type="button"
            variant="contained"
            component={Link}
            to="/shop"
            endIcon={<ArrowRight strokeWidth={2} />}
            className="!min-w-0 !grow !shrink-0 !whitespace-nowrap"
          >
            <span className="sm:hidden">Continue</span>
            <span className="hidden sm:inline">Continue Shopping</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default React.memo(CartHeader);
