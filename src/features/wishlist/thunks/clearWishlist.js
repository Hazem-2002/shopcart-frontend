import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearWishlistRequest } from "../../../api/wishlist/wishlist";

export const clearWishlist = createAsyncThunk(
  "wishlist/clearWishlist",
  async (_, { rejectWithValue }) => {
    try {
      const response = await clearWishlistRequest();

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
