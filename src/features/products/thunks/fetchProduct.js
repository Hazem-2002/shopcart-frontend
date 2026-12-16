import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductRequest } from "../../../api/product/product";

export const fetchProduct = createAsyncThunk(
  "products/fetchProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await fetchProductRequest(productId);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
