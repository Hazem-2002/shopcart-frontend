import { createAsyncThunk } from "@reduxjs/toolkit";
import { createReviewRequest } from "../../../api/product/product";
import { fetchProductReviews } from "./fetchProductReviews";

export const createReview = createAsyncThunk(
  "products/createReview",
  async (reviewData, { rejectWithValue, dispatch }) => {
    try {
      await createReviewRequest(reviewData);

      const response = await dispatch(
        fetchProductReviews({
          productId: reviewData.productId,
          page: 1,
          limit: 4,
          sort: "-createdAt",
        }),
      ).unwrap();

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
