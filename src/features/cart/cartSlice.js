import { createSlice } from "@reduxjs/toolkit";
import { fetchCart } from "./thunks/fetchCart";
import { addToCart } from "./thunks/addToCart";
import { addWishlistToCart } from "./thunks/addWishlistToCart";
import { changeCartItemQuantity } from "./thunks/changeCartItemQuantity";
import { removeFromCart } from "./thunks/removeFromCart";
import { clearCart as clearCartThunk } from "./thunks/clearCart";
import { applyCoupon } from "./thunks/applyCoupon";
import { removeCoupon } from "./thunks/removeCoupon";
import { getCartQueueLength } from "./utils/cartQueue";

const initialState = {
  cart: [],
  count: 0,
  cartRevision: 0,
  isLoading: false,
  success: false,
  error: null,
};

// helper function to update cart item from response
const updateCartItem = (state, cartItem) => {
  if (!cartItem) return;

  const existingItemIndex = state.cart.cartItems.findIndex(
    (item) => item.product._id.toString() === cartItem.product._id.toString(),
  );

  if (existingItemIndex !== -1) {
    const existingItem = state.cart.cartItems[existingItemIndex];

    const existingVariants = existingItem.variants || [];
    const updatedVariants = cartItem.variants || [];

    const mergedVariants = [
      ...existingVariants.map((existingVariant) => {
        const updatedVariant = updatedVariants.find(
          (variant) =>
            variant.variantId.toString() ===
            existingVariant.variantId.toString(),
        );

        return updatedVariant
          ? {
              ...updatedVariant,
              quantity: existingVariant.quantity,
            }
          : existingVariant;
      }),

      ...updatedVariants.filter(
        (variant) =>
          !existingVariants.some(
            (existingVariant) =>
              existingVariant.variantId.toString() ===
              variant.variantId.toString(),
          ),
      ),
    ];

    state.cart.cartItems[existingItemIndex] = {
      ...cartItem,
      quantity: existingItem.quantity,
      variants: mergedVariants,
    };
  } else {
    state.cart.cartItems.unshift(cartItem);
  }
};

const calculateCartSummary = (cartItems = [], couponDiscount = 0) => {
  const TAX_RATE = 0.14;
  const SHIPPING_PRICE = 70;

  const totalPrice = cartItems.reduce((total, item) => {
    if (item.variants?.length) {
      return (
        total +
        item.variants.reduce(
          (sum, variant) => sum + variant.price * variant.quantity,
          0,
        )
      );
    }

    return total + item.product.price * item.quantity;
  }, 0);

  const totalPriceAfterProductDiscount = cartItems.reduce((total, item) => {
    if (item.variants?.length) {
      return (
        total +
        item.variants.reduce(
          (sum, variant) =>
            sum +
            (variant.priceAfterDiscount ?? variant.price) * variant.quantity,
          0,
        )
      );
    }

    return (
      total +
      (item.product.priceAfterDiscount ?? item.product.price) * item.quantity
    );
  }, 0);

  const productDiscount = totalPrice - totalPriceAfterProductDiscount;

  const couponAmount = totalPriceAfterProductDiscount * (couponDiscount / 100);

  const totalDiscount = productDiscount + couponAmount;

  const totalPriceAfterDiscount = totalPriceAfterProductDiscount - couponAmount;

  const quantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const taxPrice = totalPriceAfterDiscount * TAX_RATE;

  const finalPrice = totalPriceAfterDiscount + taxPrice + SHIPPING_PRICE;

  return {
    totalPrice,
    totalDiscount,
    totalPriceAfterDiscount,
    quantity,
    finalPrice,
    shippingPrice: SHIPPING_PRICE,
    taxPrice,
    taxRate: TAX_RATE,
    cartItems,
  };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.cart = null;
      state.count = 0;
      state.error = null;
      state.success = false;
      state.isLoading = false;
    },

    optimisticAddToCart: (
      state,
      { payload: { product, quantity, variants = null, cartRevision } },
    ) => {
      state.cartRevision = cartRevision;
      let cartItem = state.cart?.cartItems.find(
        (item) => item.product._id === product._id,
      );

      // Add product if not exists
      if (!cartItem) {
        cartItem = {
          product,
          quantity: 0,
          variants: [],
        };

        state.cart.cartItems.push(cartItem);
      }

      // Handle variants
      if (variants?.length) {
        variants.forEach(({ variant, quantity: variantQuantity }) => {
          let variantInCart = cartItem.variants.find(
            (item) =>
              (item.variantId || item._id).toString() ===
              variant._id.toString(),
          );

          if (variantInCart) {
            variantInCart.quantity += variantQuantity;
          } else {
            cartItem.variants.push({
              ...variant,
              variantId: variant._id,
              quantity: variantQuantity,
            });
          }

          cartItem.quantity += variantQuantity;
          state.count += variantQuantity;
        });
      } else {
        cartItem.quantity += quantity;
        state.count += quantity;
      }

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },

    rollbackAddToCart: (
      state,
      { payload: { productId, quantity, variants = null } },
    ) => {
      const cartItem = state.cart?.cartItems.find(
        (item) => item.product._id === productId,
      );

      if (!cartItem) return;

      // Handle variants
      if (variants?.length) {
        variants.forEach(({ variant, quantity: variantQuantity }) => {
          const variantIndex = cartItem.variants.findIndex(
            (item) =>
              item.variantId.toString() === variant.variantId.toString(),
          );

          if (variantIndex === -1) return;

          const variantInCart = cartItem.variants[variantIndex];

          variantInCart.quantity -= variantQuantity;

          // Remove variant if quantity is zero
          if (variantInCart.quantity <= 0) {
            cartItem.variants.splice(variantIndex, 1);
          }

          cartItem.quantity -= variantQuantity;
          state.count = Math.max(0, state.count - variantQuantity);
        });
      } else {
        cartItem.quantity -= quantity;
        state.count = Math.max(0, state.count - quantity);
      }

      // Remove product if quantity is zero
      if (cartItem.quantity <= 0) {
        state.cart.cartItems = state.cart.cartItems.filter(
          (item) => item.product._id !== productId,
        );
      }

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },

    optimisticClearFromCart: (state, { payload: { productId, variantId } }) => {
      state.cartRevision += 1;
      state.cart.cartItems = state.cart.cartItems.filter((item) => {
        if (item.product._id.toString() === productId.toString()) {
          if (variantId) {
            const variant =
              item.variants.find(
                (variant) =>
                  variant.variantId.toString() === variantId.toString(),
              ) || null;

            if (variant) {
              item.quantity -= variant.quantity;
              state.count -= variant.quantity;
            }

            item.variants = item.variants.filter(
              (variant) =>
                variant.variantId.toString() !== variantId.toString(),
            );

            return item.variants.length > 0;
          }

          state.count -= item.quantity;
          return false;
        }

        return true;
      });

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },

    rollbackClearFromCart: (
      state,
      { payload: { product, variant = null, quantity = 1 } },
    ) => {
      let cartItem = state.cart.cartItems.find(
        (item) => item.product._id === product._id,
      );

      // Restore product if it was completely removed
      if (!cartItem) {
        cartItem = {
          product,
          quantity: 0,
          variants: [],
        };

        state.cart.cartItems.push(cartItem);
      }

      // Restore variant
      if (variant) {
        const variantInCart = cartItem.variants.find(
          (item) => item.variantId.toString() === variant.variantId.toString(),
        );

        if (variantInCart) {
          variantInCart.quantity += quantity;
        } else {
          cartItem.variants.push({
            ...variant,
            quantity,
          });
        }
      }

      cartItem.quantity += quantity;
      state.count += quantity;

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },

    optimisticChangeCartItemQuantity: (
      state,
      { payload: { productId, quantity, variantId = null } },
    ) => {
      const cartItem = state.cart?.cartItems.find(
        (item) => item.product._id.toString() === productId.toString(),
      );

      if (!cartItem) return;

      // Handle variant quantity
      if (variantId) {
        const variantInCart = cartItem.variants.find(
          (item) =>
            (item.variantId || item._id).toString() === variantId.toString(),
        );

        if (!variantInCart) return;

        const difference = quantity - variantInCart.quantity;

        variantInCart.quantity = quantity;
        cartItem.quantity += difference;
        state.count += difference;
      } else {
        // Handle product quantity
        const difference = quantity - cartItem.quantity;

        cartItem.quantity = quantity;
        state.count += difference;
      }

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },

    rollbackChangeCartItemQuantity: (
      state,
      { payload: { productId, previousQuantity, variantId = null } },
    ) => {
      const cartItem = state.cart?.cartItems.find(
        (item) => item.product._id.toString() === productId.toString(),
      );

      if (!cartItem) return;

      // Handle variant quantity
      if (variantId) {
        const variantInCart = cartItem.variants.find(
          (item) =>
            (item.variantId || item._id).toString() === variantId.toString(),
        );

        if (!variantInCart) return;

        const difference = previousQuantity - variantInCart.quantity;

        variantInCart.quantity = previousQuantity;
        cartItem.quantity += difference;
        state.count += difference;
      } else {
        // Handle product quantity
        const difference = previousQuantity - cartItem.quantity;

        cartItem.quantity = previousQuantity;
        state.count += difference;
      }

      // Recalculate cart summary
      const summary = calculateCartSummary(
        state.cart.cartItems,
        state.cart.coupon?.discount || 0,
      );

      Object.assign(state.cart, summary);
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;

        state.cart = action.payload.data?.cart;
        state.count = action.payload.data?.cart?.quantity || 0;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // Add To Cart
      .addCase(addToCart.fulfilled, (state, action) => {
        if (action.meta.arg.revision !== state.cartRevision) return;

        const { cartItem, ...cartData } = action.payload.data?.cart || {};

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }

        updateCartItem(state, cartItem);
      })

      // Add Wishlist To Cart
      .addCase(addWishlistToCart.fulfilled, (state, action) => {
        const { cartItems, ...cartData } = action.payload.data?.cart || {};

        if (!cartItems) return;
        if (action.meta.arg.revision !== state.cartRevision) return;

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }

        cartItems.forEach((cartItem) => {
          updateCartItem(state, cartItem);
        });
      })

      // Change Cart Item Quantity
      .addCase(changeCartItemQuantity.fulfilled, (state, action) => {
        const cartData = { ...action.payload.data?.cart };

        delete cartData.cartItem;

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }
      })

      // Remove From Cart
      .addCase(removeFromCart.fulfilled, (state, action) => {
        const cartData = { ...action.payload.data?.cart };

        delete cartData.cartItem;

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }
      })

      // Clear Cart
      .addCase(clearCartThunk.fulfilled, (state, action) => {
        state.cart = action.payload.data?.cart || null;
      })

      // Apply Coupon
      .addCase(applyCoupon.fulfilled, (state, action) => {
        const cartData = { ...action.payload.data?.cart };

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }
      })

      // Remove Coupon
      .addCase(removeCoupon.fulfilled, (state, action) => {
        const cartData = { ...action.payload.data?.cart };

        if (getCartQueueLength() === 1) {
          state.cart = {
            ...state.cart,
            ...cartData,
          };
        }
      });
  },
});

export const {
  clearCart,
  optimisticAddToCart,
  rollbackAddToCart,
  optimisticClearFromCart,
  rollbackClearFromCart,
  optimisticChangeCartItemQuantity,
  rollbackChangeCartItemQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
