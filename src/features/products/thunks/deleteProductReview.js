import { createAsyncThunk } from "@reduxjs/toolkit";
import { deleteMyProductReviewRequest } from "../../../api/product/product";

export const deleteProductReview = createAsyncThunk(
  "products/deleteProductReview",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await deleteMyProductReviewRequest(reviewId);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
