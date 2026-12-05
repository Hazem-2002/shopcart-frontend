import api from "../axios";

export const addToCartRequest = (cartData) => api.post("/carts/add", cartData);

export const fetchCartRequest = (params) =>
  api.get("/carts/my-cart", { params });

export const changeItemQuantityRequest = (cartItemData) =>
  api.patch("/carts/update", cartItemData);

export const applyCouponRequest = (couponData) =>
  api.post("/carts/apply-coupon", couponData);

export const removeCouponRequest = () => api.delete("/carts/remove-coupon");

export const removeItemFromCartRequest = (cartItemData) =>
  api.delete("/carts/remove", {
    data: cartItemData,
  });

export const clearCartRequest = () => api.delete("/carts/clear");

export const addWishlistToCartRequest = () =>
  api.post("/carts/add-wishlist-items-to-cart", {});
