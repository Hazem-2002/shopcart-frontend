import { createAsyncThunk } from "@reduxjs/toolkit";
import { updateCurrentUserRequest } from "../../../api/user/user";

export const updateCurrentUser = createAsyncThunk(
  "user/updateCurrentUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await updateCurrentUserRequest(userData);

      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
