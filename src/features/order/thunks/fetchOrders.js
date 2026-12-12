import { createAsyncThunk } from "@reduxjs/toolkit";
import { getUserOrders } from "../../../api/order/order";

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (
    { page, limit, sort, fields, search, orderStatus } = {},
    { rejectWithValue },
  ) => {
    try {
      const params = new URLSearchParams();

      if (page) params.append("page", page);
      if (limit) params.append("limit", limit);
      if (sort) params.append("sort", sort);
      if (fields) params.append("fields", fields);
      if (search) params.append("search", search);
      if (orderStatus) params.append("orderStatus", orderStatus);

      const response = await getUserOrders(params.toString());

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
