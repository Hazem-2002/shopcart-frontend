import { createSlice } from "@reduxjs/toolkit";

import { fetchWishlist } from "./thunks/fetchWishlist";
import { addToWishlist } from "./thunks/addToWishlist";
import { deleteFromWishlist } from "./thunks/deleteFromWishlist";
import { clearWishlist as clearWishlistThunk } from "./thunks/clearWishlist";

// Initial State
const initialState = {
  wishlist: [],
  count: 0,
  isLoading: false,
  success: false,
  error: null,
};

// Helpers
const toggleWishlistItem = (wishlist, productId, product = null) => {
  const exists = wishlist.some((item) => item._id === productId);

  return exists
    ? wishlist.filter((item) => item._id !== productId)
    : [...wishlist, product || { _id: productId }];
};

// Wishlist Slice
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    // Clear Wishlist Locally
    clearWishlist: (state) => {
      state.wishlist = [];
      state.count = 0;
    },

    // Optimistic Toggle Wishlist
    optimisticToggleWishlist: (
      state,
      { payload: { productId, product = null } },
    ) => {
      state.wishlist = toggleWishlistItem(state.wishlist, productId, product);

      state.count = state.wishlist.length;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch Wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })

      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;

        state.wishlist = action.payload.data.wishlist;
        state.count = action.payload.totalResults;
      })

      .addCase(fetchWishlist.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // Add To Wishlist
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.success = true;

        const updatedWishlist = action.payload.data.wishlist;

        state.wishlist = state.wishlist.map((item) => {
          const updatedItem = updatedWishlist.find(
            (updated) => updated._id === item._id,
          );

          return updatedItem ? updatedItem : item;
        });
      })

      // Delete From Wishlist
      .addCase(deleteFromWishlist.fulfilled, (state, action) => {
        state.success = true;

        const updatedWishlist = action.payload.data.wishlist;

        state.wishlist = state.wishlist.map((item) => {
          const updatedItem = updatedWishlist.find(
            (updated) => updated._id === item._id,
          );

          return updatedItem ? updatedItem : item;
        });
      })

      // Clear Wishlist
      .addCase(clearWishlistThunk.fulfilled, (state) => {
        state.success = true;
        state.error = null;
        state.wishlist = [];
        state.count = 0;
      })

      // Add / Delete Rejected
      .addMatcher(
        (action) =>
          [
            addToWishlist.rejected.type,
            deleteFromWishlist.rejected.type,
            clearWishlistThunk.rejected.type,
          ].includes(action.type),
        (state, action) => {
          state.success = false;
          state.error = action.payload;
        },
      );
  },
});

// Actions & Reducer
export const { clearWishlist, optimisticToggleWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
