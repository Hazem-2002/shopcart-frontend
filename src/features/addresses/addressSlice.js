import { createSlice } from "@reduxjs/toolkit";
import { fetchAddresses } from "./thunks/fetchAddresses";
import { editAddress } from "./thunks/editAddress";
import { addAddress } from "./thunks/addAddress";
import { deleteAddress } from "./thunks/deleteAddress";

const initialState = {
  addresses: [],
  defaultAddress: null,
  selectedAddress: null,
  isLoading: true,
  success: false,
  error: null,
};

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    clearAddressError: (state) => {
      state.error = null;
    },

    setSelectedAddress: (state, action) => {
      const selectedAddressId = action.payload;
      const selectedAddress = state.addresses.find(
        (address) => address._id === selectedAddressId,
      );
      state.selectedAddress = selectedAddress;

      localStorage.setItem("selectedAddress", selectedAddressId);
    },

    optimisticRemoveAddress: (state, action) => {
      const addressId = action.payload;

      const isSelectedAddressDeleted = state.selectedAddress?._id === addressId;

      state.addresses = state.addresses.filter(
        (address) => address._id !== addressId,
      );

      if (isSelectedAddressDeleted) {
        state.selectedAddress =
          state.addresses.find(
            (address) => address._id === state.defaultAddress?._id,
          ) ||
          state.addresses[0] ||
          null;
      }

      if (state.defaultAddress?._id === addressId) {
        state.defaultAddress = null;
      }
    },

    rollbackDeleteAddress: (state, action) => {
      state.addresses = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch Addresses
      .addCase(fetchAddresses.pending, (state) => {
        state.isLoading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success = true;
        state.error = null;
        state.addresses = action.payload.data.addresses;
        state.defaultAddress =
          action.payload.data.addresses.find((address) => address.isDefault) ||
          null;
        state.selectedAddress = localStorage.getItem("selectedAddress")
          ? state.addresses.find(
              (address) =>
                address._id === localStorage.getItem("selectedAddress"),
            )
          : state.defaultAddress;
      })
      .addCase(fetchAddresses.rejected, (state, action) => {
        state.isLoading = false;
        state.success = false;
        state.error = action.payload;
      })

      // Add Address
      .addCase(addAddress.fulfilled, (state, action) => {
        state.addresses = [...action.payload.data.addresses].reverse();
        state.defaultAddress =
          action.payload.data.addresses.find((address) => address.isDefault) ||
          null;

        const selectedAddress = state.addresses.find(
          (address) => address._id === state.selectedAddress?._id,
        );

        state.selectedAddress = state.selectedAddress
          ? selectedAddress
            ? selectedAddress
            : state.defaultAddress || state.addresses[0] || null
          : state.defaultAddress || state.addresses[0] || null;
      })

      // Edit Address
      .addCase(editAddress.fulfilled, (state, action) => {
        state.addresses = action.payload.data.addresses;
        state.defaultAddress =
          action.payload.data.addresses.find((address) => address.isDefault) ||
          null;

        if (
          !state.addresses.some(
            (address) => address._id === state.selectedAddress?._id,
          )
        ) {
          state.selectedAddress =
            state.defaultAddress || state.addresses[0] || null;
        } else {
          state.selectedAddress =
            state.addresses.find(
              (address) => address._id === state.selectedAddress?._id,
            ) || null;
        }
      })

      // Delete Address
      .addCase(deleteAddress.fulfilled, (state, action) => {
        // state.addresses = action.payload.data.addresses;
        state.defaultAddress =
          action.payload.data.addresses.find((address) => address.isDefault) ||
          null;

        if (
          !state.addresses.some(
            (address) => address._id === state.selectedAddress?._id,
          )
        ) {
          state.selectedAddress =
            state.defaultAddress || state.addresses[0] || null;
        } else {
          state.selectedAddress =
            state.addresses.find(
              (address) => address._id === state.selectedAddress?._id,
            ) || null;
        }
      });
  },
});

export const {
  clearAddressError,
  setSelectedAddress,
  optimisticRemoveAddress,
  rollbackDeleteAddress,
} = addressSlice.actions;

export default addressSlice.reducer;
