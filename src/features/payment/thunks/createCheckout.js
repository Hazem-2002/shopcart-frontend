import { createAsyncThunk } from "@reduxjs/toolkit";
import { createCheckoutRequest } from "../../../api/payment/payment";

export const createCheckout = createAsyncThunk(
  "payment/createCheckout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await createCheckoutRequest();

      return response;
    } catch (error) {
      console.log(error.response?.data);

      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
