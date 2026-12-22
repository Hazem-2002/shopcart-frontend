import api from "../axios";

export const fetchProductRequest = (productId) =>
  api.get(`/products/${productId}`);

export const fetchProductsRequest = (params, config = {}) =>
  api.get("/products", {
    params,
    ...config,
  });

export const fetchProductsPriceRangeRequest = (params) =>
  api.get("/products/price-range", { params });

export const fetchProductReviewsRequest = (productId, params) =>
  api.get(`/products/${productId}/reviews`, { params });

export const fetchMyProductReviewRequest = (productId) =>
  api.get(`/reviews/${productId}/reviews/me`);

export const editMyProductReviewRequest = (reviewId, reviewData) =>
  api.patch(`/reviews/${reviewId}`, reviewData);

export const deleteMyProductReviewRequest = (reviewId) =>
  api.delete(`/reviews/${reviewId}`);

export const createReviewRequest = (reviewData) =>
  api.post("/reviews", reviewData);

export const fetchRelatedProductsRequest = (productId, limit) =>
  api.get(`/products/${productId}/related?limit=${limit}`);
