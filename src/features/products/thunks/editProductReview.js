import { createAsyncThunk } from "@reduxjs/toolkit";
import { editMyProductReviewRequest } from "../../../api/product/product";

export const editProductReview = createAsyncThunk(
  "products/editProductReview",
  async ({ reviewId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await editMyProductReviewRequest(reviewId, reviewData);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
