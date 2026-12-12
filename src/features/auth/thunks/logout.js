import { createAsyncThunk } from "@reduxjs/toolkit";
import { logoutRequest } from "../../../api/auth/auth";
import { clearCart } from "../../cart/cartSlice";
import { clearWishlist } from "../../wishlist/wishlistSlice";

import { queueCartRequest } from "../../cart/utils/cartQueue";
import { queueWishlistRequest } from "../../wishlist/utils/wishlistQueue";

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const logoutResponse = await logoutRequest();

      // Clear cart and wishlist on logout
      await Promise.all([
        queueCartRequest(() => dispatch(clearCart())),
        queueWishlistRequest(() => dispatch(clearWishlist())),
      ]);

      // Clear tokens from localStorage and cookies
      localStorage.removeItem("accessToken");
      localStorage.removeItem("CSRFToken");

      document.cookie =
        "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

      return logoutResponse;
    } catch (error) {
      return rejectWithValue(
        console.log(error.response?.data || { message: error.message }),
        error.response?.data || { message: error.message },
      );
    }
  },
);
