import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

// Components
import ProductReviewsHeader from "./Components/ProductReviewsHeader";
import ProductReviewsSummary from "./Components/ProductReviewsSummary";
import ProductReviewsList from "./Components/ProductReviewsList";
import ProductReviewsLoadMore from "./Components/ProductReviewsLoadMore";
import ProductReviewForm from "./Components/ProductReviewForm";
import ProductEmptyReviewsState from "./Components/ProductEmptyReviewsState";

// Skeletons
import ProductReviewsHeaderSkeleton from "./Skeletons/ProductReviewsHeaderSkeleton";
import ProductReviewsSummarySkeleton from "./Skeletons/ProductReviewsSummarySkeleton";
import ProductReviewsSkeleton from "./Skeletons/ProductReviewsSkeleton";
import ProductReviewFormSkeleton from "./Skeletons/ProductReviewFormSkeleton";

// Thunks
import { fetchProduct } from "../../../../features/products/thunks/fetchProduct";
import { editProductReview } from "../../../../features/products/thunks/editProductReview";
import { fetchProductReviews } from "../../../../features/products/thunks/fetchProductReviews";
import { fetchMyProductReview } from "../../../../features/products/thunks/fetchMyProductReview";
import { createReview } from "../../../../features/products/thunks/createReview";
import { deleteProductReview } from "../../../../features/products/thunks/deleteProductReview";

const REVIEWS_PER_LOAD = 3;

const EMPTY_REVIEWS_DATA = {
  reviews: [],
  currentPage: 1,
  totalPages: 0,
  totalResults: 0,
  nextPage: null,
  prevPage: null,
  isLoading: false,
};

const EMPTY_RATINGS_DISTRIBUTION = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map(
  (rating) => ({
    rating,
    count: 0,
  }),
);

const ProductReviews = ({ product }) => {
  const dispatch = useDispatch();
  const scrollableAreaRef = useRef(null);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [initialLoading, setInitialLoading] = useState(true);

  const [myReview, setMyReview] = useState(null);
  const [createReviewLoading, setCreateReviewLoading] = useState(false);

  // Reviews Data
  const reviewsData = product?.reviews ?? EMPTY_REVIEWS_DATA;
  const reviews = reviewsData.reviews ?? [];

  const ratingsQuantity = product?.ratingsQuantity ?? 0;
  const ratingsAverage = product?.ratingsAverage ?? 0;

  const ratingsDistribution =
    product?.ratingsDistribution ?? EMPTY_RATINGS_DISTRIBUTION;

  const isLoading = reviewsData.isLoading ?? false;
  const hasMoreReviews = Boolean(reviewsData.nextPage);

  // Fetch Current User Review
  useEffect(() => {
    if (!product?._id || !user?._id || !isAuthenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInitialLoading(false);
      return;
    }

    let isMounted = true;

    const fetchMyReview = async () => {
      try {
        const response = await dispatch(
          fetchMyProductReview(product._id),
        ).unwrap();

        if (isMounted) {
          setMyReview(response?.review ?? null);
        }
      } catch (error) {
        console.error("Error fetching my review:", error);
      } finally {
        if (isMounted) {
          setInitialLoading(false);
        }
      }
    };

    fetchMyReview();

    return () => {
      isMounted = false;
    };
  }, [dispatch, product?._id, user?._id, isAuthenticated]);

  // Load More Reviews
  const handleLoadMore = async () => {
    if (isLoading || !hasMoreReviews || !product?._id) {
      return;
    }
    try {
      await dispatch(
        fetchProductReviews({
          productId: product._id,
          page: reviewsData.nextPage,
          limit: REVIEWS_PER_LOAD,
          sort: "-createdAt",
        }),
      ).unwrap();
    } catch (error) {
      console.log(error.message || "Error loading more reviews");
    }
  };

  const handleUpdateReview = async (reviewData) => {
    await dispatch(editProductReview(reviewData)).unwrap();

    await dispatch(fetchProduct(product._id)).unwrap();
  };

  const handleDeleteReview = async (reviewId) => {
    if (!reviewId || !product?._id) return;

    try {
      await dispatch(deleteProductReview(reviewId)).unwrap();
      setMyReview(null);
      await dispatch(fetchProduct(product._id)).unwrap();
    } catch (error) {
      console.log(error.message || "Error deleting review");
    }
  };

  const createReviewHandler = async (reviewData) => {
    setCreateReviewLoading(true);
    try {
      await dispatch(createReview(reviewData)).unwrap();
      setMyReview(reviewData);
      await dispatch(fetchProduct(product._id)).unwrap();
      if (scrollableAreaRef.current) {
        scrollableAreaRef.current.scrollTop = 0;
      }
    } catch (error) {
      console.log(error.message || "Error submitting review");
    } finally {
      setCreateReviewLoading(false);
    }
  };

  return (
    <section className="border-t border-border/70 pt-8 sm:pt-10">
      {/* SECTION HEADER */}
      {initialLoading ? (
        <ProductReviewsHeaderSkeleton />
      ) : (
        <ProductReviewsHeader ratingsQuantity={ratingsQuantity} />
      )}

      {/* RATINGS SUMMARY */}
      {initialLoading ? (
        <ProductReviewsSummarySkeleton />
      ) : (
        <ProductReviewsSummary
          reviews={reviews}
          ratingsAverage={ratingsAverage}
          ratingsQuantity={ratingsQuantity}
          ratingsDistribution={ratingsDistribution}
        />
      )}

      <div className="flex h-[480px] flex-col overflow-hidden rounded-2xl border border-border bg-bg-surface shadow sm:h-[560px]">
        {/* SCROLLABLE REVIEWS AREA */}
        <div
          ref={scrollableAreaRef}
          className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4"
        >
          {/* INITIAL LOADING */}
          {(isLoading && !createReviewLoading && reviews.length === 0) ||
          initialLoading ? (
            <ProductReviewsSkeleton count={3} />
          ) : reviews.length > 0 ? (
            <>
              {/* REVIEWS LIST */}
              <ProductReviewsList
                reviews={reviews}
                currentUser={user}
                handleUpdate={handleUpdateReview}
                handleDelete={handleDeleteReview}
              />

              {/* LOAD MORE SKELETON */}
              {isLoading && !createReviewLoading && (
                <ProductReviewsSkeleton count={3} />
              )}

              {/* LOAD MORE */}
              {hasMoreReviews && (
                <ProductReviewsLoadMore
                  visibleCount={reviews.length}
                  totalCount={ratingsQuantity}
                  onLoadMore={handleLoadMore}
                  isLoading={isLoading && !createReviewLoading}
                />
              )}
            </>
          ) : (
            <ProductEmptyReviewsState />
          )}
        </div>

        {/* FIXED REVIEW COMPOSER */}
        {isAuthenticated &&
        (!myReview || !Object.keys(myReview).length) &&
        user.role !== "super-admin" &&
        user.role !== "admin" ? (
          <div className="shrink-0 border-t border-border bg-bg-surface p-3 sm:p-4">
            {initialLoading ? (
              <ProductReviewFormSkeleton />
            ) : (
              <ProductReviewForm
                currentUser={user}
                product={product}
                onReviewSubmit={createReviewHandler}
              />
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default React.memo(ProductReviews);
