import { createAsyncThunk } from "@reduxjs/toolkit";
import { addWishlistToCartRequest } from "../../../api/cart/cart";

export const addWishlistToCart = createAsyncThunk(
  "cart/addWishlistToCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await addWishlistToCartRequest();

      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
