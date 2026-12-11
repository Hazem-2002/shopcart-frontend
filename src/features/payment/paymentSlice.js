import { createSlice } from "@reduxjs/toolkit";
import { createCheckout } from "./thunks/createCheckout";

const initialState = {
  clientSecret: null,
  isLoading: false,
  success: false,
  error: null,
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    resetPayment: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      .addCase(createCheckout.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createCheckout.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;
        state.clientSecret = action.payload.data?.client_secret;
      })
      .addCase(createCheckout.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      });
  },
});

export const { resetPayment } = paymentSlice.actions;

export default paymentSlice.reducer;
