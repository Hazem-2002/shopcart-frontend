import { createAsyncThunk } from "@reduxjs/toolkit";
import { getUserOrdersStats } from "../../../api/order/order";

export const fetchOrdersStats = createAsyncThunk(
  "orders/fetchOrdersStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserOrdersStats();

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
