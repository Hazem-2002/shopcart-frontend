import api from "../axios";

export const fetchAddressesRequest = () => api.get("/addresses");

export const addAddressRequest = (newAddressData) =>
  api.post("/addresses", newAddressData);

export const editAddressRequest = (addressId, updatedData) =>
  api.patch(`/addresses/${addressId}`, updatedData);

export const deleteAddressRequest = (addressId) =>
  api.delete(`/addresses/${addressId}`);
