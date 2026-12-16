import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMyProductReviewRequest } from "../../../api/product/product";

export const fetchMyProductReview = createAsyncThunk(
  "products/fetchMyProductReview",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await fetchMyProductReviewRequest(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
