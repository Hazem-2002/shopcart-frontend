import { createAsyncThunk } from "@reduxjs/toolkit";
import { addAddressRequest } from "../../../api/address/address";

export const addAddress = createAsyncThunk(
  "addresses/addAddress",
  async (newAddressData, { rejectWithValue }) => {
    try {
      const response = await addAddressRequest(newAddressData);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
