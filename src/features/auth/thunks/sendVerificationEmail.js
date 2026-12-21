import { createAsyncThunk } from "@reduxjs/toolkit";
import { sendVerificationEmailRequest } from "../../../api/auth/auth";

export const sendVerificationEmail = createAsyncThunk(
  "auth/resendVerificationEmail",
  async (email, { rejectWithValue }) => {
    try {
      return await sendVerificationEmailRequest(email);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: error.message || "Something went wrong",
        },
      );
    }
  },
);
