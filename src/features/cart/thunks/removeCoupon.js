import { createAsyncThunk } from "@reduxjs/toolkit";
import { removeCouponRequest } from "../../../api/cart/cart";

export const removeCoupon = createAsyncThunk(
  "cart/removeCoupon",
  async (_, { rejectWithValue }) => {
    try {
      const response = await removeCouponRequest();

      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
