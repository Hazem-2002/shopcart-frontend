import { createAsyncThunk } from "@reduxjs/toolkit";
import { applyCouponRequest } from "../../../api/cart/cart";

export const applyCoupon = createAsyncThunk(
  "cart/applyCoupon",
  async (couponData, { rejectWithValue }) => {
    try {
      const response = await applyCouponRequest(couponData);

      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
