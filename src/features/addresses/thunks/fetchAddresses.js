import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAddressesRequest } from "../../../api/address/address";

export const fetchAddresses = createAsyncThunk(
  "addresses/fetchAddresses",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAddressesRequest();

      return response;
    } catch (error) {
      console.log(error.response?.data || { message: error.message });
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
