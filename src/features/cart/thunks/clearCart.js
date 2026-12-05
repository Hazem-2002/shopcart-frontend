import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearCartRequest } from "../../../api/cart/cart";

export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await clearCartRequest();
      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
