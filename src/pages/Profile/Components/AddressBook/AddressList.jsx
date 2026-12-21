import React from "react";
import { useDispatch } from "react-redux";

// Components
import AddressCard from "./AddressCard";

// Thunks & Actions
import { deleteAddress } from "../../../../features/addresses/thunks/deleteAddress";
import {
  optimisticRemoveAddress,
  rollbackDeleteAddress,
} from "../../../../features/addresses/addressSlice";

// toast
import { toast } from "react-toastify";

const AddressList = ({ addresses = [], addressFormDataHandler }) => {
  const dispatch = useDispatch();

  const handleDelete = async (addressId) => {
    const previousAddresses = [...addresses];

    try {
      dispatch(optimisticRemoveAddress(addressId));
      toast.success("Address deleted successfully");
      await dispatch(deleteAddress(addressId)).unwrap();
    } catch (error) {
      dispatch(rollbackDeleteAddress(previousAddresses));
      toast.error(
        error.message || "Failed to delete address. Please try again.",
      );
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      {[...addresses].reverse().map((address) => (
        <AddressCard
          key={address._id}
          address={address}
          addressFormDataHandler={addressFormDataHandler}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default React.memo(AddressList);
