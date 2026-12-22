import { createSlice } from "@reduxjs/toolkit";
import { fetchProduct } from "./thunks/fetchProduct";
import { fetchProducts } from "./thunks/fetchProducts";
import { fetchProductsPriceRange } from "./thunks/fetchProductsPriceRange";
import { fetchProductReviews } from "./thunks/fetchProductReviews";
import { createReview } from "./thunks/createReview";
import { editProductReview } from "./thunks/editProductReview";
import { deleteProductReview } from "./thunks/deleteProductReview";

const initialState = {
  products: [],
  totalPages: null,
  currentPage: null,
  nextPage: null,
  prevPage: null,
  count: 0,
  priceRange: [0, 1000000],
  isLoading: true,
  success: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Handle fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
        state.nextPage = action.payload.nextPage;
        state.prevPage = action.payload.prevPage;
        state.count = action.payload.totalResults;
        state.products = action.payload.data.products;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // Handle fetchProduct
      .addCase(fetchProduct.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;

        const fetchedProduct = action.payload.data.product;

        const existingProduct = state.products.find(
          (product) => product._id === fetchedProduct._id,
        );

        if (existingProduct) {
          const existingReviews = existingProduct.reviews;

          Object.assign(existingProduct, fetchedProduct, {
            reviews: existingReviews,
          });
        } else {
          state.products.push(fetchedProduct);
        }
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // Handle fetchProductReviews
      .addCase(fetchProductReviews.pending, (state, action) => {
        const { productId } = action.meta.arg;

        state.products = state.products.map((product) => {
          if (product._id !== productId) return product;

          return {
            ...product,
            reviews: {
              ...(product.reviews ?? {}),
              reviews: product.reviews?.reviews ?? [],
              isLoading: true,
            },
          };
        });
      })
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        const { currentPage, totalPages, totalResults, nextPage, prevPage } =
          action.payload;

        const { reviews } = action.payload.data;
        const { productId } = action.meta.arg;

        state.products = state.products.map((product) => {
          if (product._id !== productId) return product;

          const previousReviews = product.reviews?.reviews ?? [];

          const updatedReviews =
            currentPage === 1
              ? reviews
              : [
                  ...previousReviews,
                  ...reviews.filter(
                    (newReview) =>
                      !previousReviews.some(
                        (oldReview) => oldReview._id === newReview._id,
                      ),
                  ),
                ];

          return {
            ...product,
            reviews: {
              reviews: updatedReviews,
              currentPage,
              totalPages,
              totalResults,
              nextPage,
              prevPage,
              isLoading: false,
            },
          };
        });
      })
      .addCase(fetchProductReviews.rejected, (state, action) => {
        const { productId } = action.meta.arg;

        state.products = state.products.map((product) => {
          if (product._id !== productId) return product;

          return {
            ...product,
            reviews: {
              ...(product.reviews ?? {}),
              isLoading: false,
            },
          };
        });
      })

      // Handle createReview
      .addCase(createReview.fulfilled, (state, action) => {
        const { currentPage, totalPages, totalResults, nextPage, prevPage } =
          action.payload;

        const { reviews } = action.payload.data;
        const { productId } = action.meta.arg;

        state.products = state.products.map((product) => {
          if (product._id !== productId) return product;

          return {
            ...product,
            reviews: {
              reviews: reviews,
              currentPage,
              totalPages,
              totalResults,
              nextPage,
              prevPage,
              isLoading: false,
            },
          };
        });
      })

      // Handle editProductReview
      .addCase(editProductReview.fulfilled, (state, action) => {
        const { review } = action.payload.data;
        const { reviewId } = action.meta.arg;

        state.products = state.products.map((product) => {
          const updatedReviews = product.reviews.reviews.map((r) =>
            r._id.toString() === reviewId.toString() ? review : r,
          );

          return {
            ...product,
            reviews: {
              ...product.reviews,
              reviews: updatedReviews,
            },
          };
        });
      })

      // Handle deleteProductReview
      .addCase(deleteProductReview.fulfilled, (state, action) => {
        const reviewId = action.meta.arg.toString();

        state.products.forEach((product) => {
          const reviews = product.reviews?.reviews || [];

          product.reviews.reviews = reviews.filter(
            (review) => review._id?.toString() !== reviewId,
          );

          if (product.reviews) {
            product.reviews.totalReviews = product.reviews.reviews.length;
          }
        });
      })

      // Handle fetchProductsPriceRange
      .addCase(fetchProductsPriceRange.fulfilled, (state, action) => {
        const { minPrice, maxPrice } = action.payload.data.priceRange;
        state.priceRange = [minPrice, maxPrice];
      });
  },
});

export default productSlice.reducer;
