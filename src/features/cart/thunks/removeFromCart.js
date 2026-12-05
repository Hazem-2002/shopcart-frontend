import { createAsyncThunk } from "@reduxjs/toolkit";
import { removeItemFromCartRequest } from "../../../api/cart/cart";

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (cartItemData, { rejectWithValue }) => {
    try {
      const response = await removeItemFromCartRequest(cartItemData);
      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
