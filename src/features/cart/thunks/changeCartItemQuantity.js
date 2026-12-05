import { createAsyncThunk } from "@reduxjs/toolkit";
import { changeItemQuantityRequest } from "../../../api/cart/cart";

export const changeCartItemQuantity = createAsyncThunk(
  "cart/changeCartItemQuantity",
  async (cartItemData, { rejectWithValue }) => {
    try {
      const response = await changeItemQuantityRequest(cartItemData);
      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
