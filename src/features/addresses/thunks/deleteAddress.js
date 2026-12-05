import { createAsyncThunk } from "@reduxjs/toolkit";
import { deleteAddressRequest } from "../../../api/address/address";

export const deleteAddress = createAsyncThunk(
  "addresses/deleteAddress",
  async (addressId, { rejectWithValue }) => {
    try {
      const response = await deleteAddressRequest(addressId);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
