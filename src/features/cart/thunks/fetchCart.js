import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCartRequest } from "../../../api/cart/cart";

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async ({ page, limit, sort, fields, search } = {}, { rejectWithValue }) => {
    try {
      const response = await fetchCartRequest({
        page,
        limit,
        sort,
        fields,
        search,
      });

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
