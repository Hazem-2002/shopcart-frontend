import { createAsyncThunk } from "@reduxjs/toolkit";
import { editAddressRequest } from "../../../api/address/address";

export const editAddress = createAsyncThunk(
  "addresses/editAddress",
  async ({ addressId, updatedData }, { rejectWithValue }) => {
    try {
      const response = await editAddressRequest(addressId, updatedData);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
