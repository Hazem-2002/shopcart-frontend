import React, { useState } from "react";
import { useSelector } from "react-redux";

// Components
import AddressBookHeader from "./AddressBookHeader";
import AddressList from "./AddressList";
import EmptyAddressBook from "./EmptyAddressBook";
import AddressFormModal from "../../../../components/UI/AddressFormModal/AddressFormModal";

const AddressBook = () => {
  const { addresses } = useSelector((store) => store.addresses);

  const [addressFormData, setAddressFormData] = useState({
    open: false,
    mode: "edit",
    initialData: null,
  });

  const addressFormDataHandler = (data) => {
    setAddressFormData({ ...addressFormData, ...data });
  };

  return (
    <div>
      {addresses.length ? (
        <section className="overflow-hidden rounded-xl border border-border bg-bg-surface shadow">
          {/* Section Header */}

          <AddressBookHeader
            addressesCount={addresses.length}
            addressFormData={addressFormData}
            addressFormDataHandler={addressFormDataHandler}
          />

          {/* Address List */}
          <div className="p-4 sm:p-6">
            <AddressList
              addresses={addresses}
              addressFormData={addressFormData}
              addressFormDataHandler={addressFormDataHandler}
            />
          </div>
        </section>
      ) : (
        <EmptyAddressBook addressFormDataHandler={addressFormDataHandler} />
      )}

      <AddressFormModal
        open={addressFormData.open}
        onClose={() =>
          addressFormDataHandler({ ...addressFormData, open: false })
        }
        initialData={addressFormData.initialData}
        mode={addressFormData.mode}
      />
    </div>
  );
};

export default React.memo(AddressBook);
