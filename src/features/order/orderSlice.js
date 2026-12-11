import { createSlice } from "@reduxjs/toolkit";
import { fetchOrders } from "./thunks/fetchOrders";
import { fetchOrdersStats } from "./thunks/fetchOrdersStats";

const initialState = {
  orders: [],
  ordersStats: null,
  currentPage: 1,
  totalPages: 1,
  totalOrders: 0,
  nextPage: 0,
  prevPage: 0,
  isLoading: false,
  success: false,
  error: null,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchOrders
      .addCase(fetchOrders.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
        state.totalOrders = action.payload.totalResults;
        state.nextPage = action.payload.nextPage;
        state.prevPage = action.payload.prevPage;
        state.orders = action.payload.data.orders;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // fetchOrdersStats
      .addCase(fetchOrdersStats.fulfilled, (state, action) => {
        state.ordersStats = action.payload.data.orderStats;
      });
  },
});

export default orderSlice.reducer;
