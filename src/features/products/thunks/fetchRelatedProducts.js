import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchRelatedProductsRequest } from "../../../api/product/product";

export const fetchRelatedProducts = createAsyncThunk(
  "products/fetchRelatedProducts",
  async ({ productId, limit }, { rejectWithValue }) => {
    try {
      const response = await fetchRelatedProductsRequest(productId, limit);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
