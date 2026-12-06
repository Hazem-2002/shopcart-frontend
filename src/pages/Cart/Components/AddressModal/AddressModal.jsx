import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import { MapPin, Plus, X, Check, MapPinned } from "lucide-react";

// Components
import { Dialog, DialogContent } from "@mui/material";
import Button from "../../../../components/UI/Button";
import IconButton from "../../../../components/UI/IconButton";
import AddressCard from "./Components/AddressCard";
import AddressCardSkeleton from "./Components/AddressCardSkeleton";
import AddressEmptyState from "./Components/AddressEmptyState";
import AddressFormModal from "../AddressFormModal/AddressFormModal";

// Actions
import { setSelectedAddress as setSelectedAddressThunk } from "../../../../features/addresses/addressSlice";

const AddressModal = ({ open = true, onClose }) => {
  const dispatch = useDispatch();
  const { addresses, isLoading, selectedAddress } = useSelector(
    (store) => store.addresses,
  );

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [FormModal, setFormModal] = useState({
    open: false,
    mode: "add",
    initialData: null,
  });

  // Initialize selected address when the modal opens
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedAddressId(
      selectedAddress?._id ||
        addresses.find((address) => address.isDefault)?._id ||
        addresses[0]?._id ||
        null,
    );
  }, [open, addresses, selectedAddress]);

  // Confirm Selected Address
  const handleConfirm = () => {
    if (selectedAddressId) {
      dispatch(setSelectedAddressThunk(selectedAddressId));
      onClose?.();
    }
  };

  // Main Dialog Title
  const TitleClass =
    "flex items-center gap-2 text-xs font-semibold leading-5 text-text-primary min-[400px]:text-[13px] sm:text-sm";

  // Section Title
  const SectionTitleClass =
    "flex items-center gap-1.5 text-[11px] font-semibold leading-5 text-text-primary min-[400px]:text-xs sm:text-[13px]";

  // Main Dialog Description
  const DescriptionClass =
    "text-[10px] leading-4 text-text-secondary min-[400px]:text-[11px] sm:text-xs";

  // Section Description
  const SectionDescriptionClass =
    "text-[10px] leading-4 text-text-secondary min-[400px]:text-[10.5px] sm:text-[11px]";

  // Main Dialog Icon Container
  const IconContainerClass =
    "flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary sm:size-9";

  // Section Icon Container
  const SectionIconContainerClass =
    "flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary min-[400px]:size-7.5 sm:size-8";

  // Main Dialog Icon
  const IconClass = "size-4 shrink-0 sm:size-[18px]";

  // Section Icon
  const SectionIconClass =
    "size-3.5 shrink-0 min-[400px]:size-4 sm:size-[17px]";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      disableScrollLock={false}
      maxWidth={false}
      slotProps={{
        paper: {
          className:
            "!m-0 !flex !max-w-none !flex-col !shadow-none !bg-bg-card !w-[95vw] md:!w-[70vw] !h-[88dvh] !rounded-lg !overflow-hidden",
        },
        backdrop: { className: "!bg-black/15" },
      }}
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2.5 border-b border-border px-3 py-3.5 min-[375px]:gap-3 min-[375px]:px-4 min-[375px]:py-4 sm:px-5 sm:py-5">
        <div className="flex min-w-0 items-center gap-2.5 min-[375px]:gap-3">
          <div className={IconContainerClass}>
            <MapPin strokeWidth={2} className={IconClass} />
          </div>

          <div className="min-w-0">
            <h2 className={`${TitleClass} truncate`}>
              Select Delivery Address
            </h2>

            <p className={`mt-0.5 ${DescriptionClass}`}>
              Choose where you want your order delivered
            </p>
          </div>
        </div>

        {/* Close Button */}
        <IconButton
          ariaLabel="Close address form"
          onClick={onClose}
          className="!size-8 !shrink-0 !text-text-secondary hover:!bg-bg-transparent hover:!border-transparent hover:!text-secondary/85 sm:!size-9"
          icon={<X className={IconClass} />}
        />
      </div>

      {/* Content */}
      <DialogContent className="!flex !flex-col !min-h-0 !flex-1 !overflow-y-auto !overflow-x-hidden !border-0 !px-3 !py-4 min-[375px]:!px-4 sm:!px-5 sm:!py-5">
        {/* Section Header */}
        <div className="mb-3 flex items-center justify-between gap-2.5 min-[375px]:mb-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className={SectionIconContainerClass}>
              <MapPinned className={SectionIconClass} />
            </div>

            <div className="min-w-0">
              <h3 className={SectionTitleClass}>Saved Addresses</h3>

              <p className={`mt-0.5 ${SectionDescriptionClass}`}>
                Select an address for your delivery
              </p>
            </div>
          </div>

          <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary-light px-1.5 py-1.5 text-[9px] font-semibold text-primary min-[360px]:gap-1.5 min-[360px]:px-2 min-[360px]:py-2 min-[400px]:text-[10px] sm:px-2.5 sm:text-xs">
            <MapPin className="size-2.5 min-[360px]:size-[11px] min-[400px]:size-3" />
            {addresses.length}{" "}
            {addresses.length === 1 ? "Address" : "Addresses"}
          </span>
        </div>

        {/* Loading / Addresses / Empty State */}
        {isLoading ? (
          <AddressCardSkeleton />
        ) : addresses.length > 0 ? (
          <div className="space-y-2.5 min-[375px]:space-y-3">
            {addresses.map((address) => {
              const isSelected = selectedAddressId === address._id;

              return (
                <AddressCard
                  key={address._id}
                  address={address}
                  isSelected={isSelected}
                  setSelectedAddress={setSelectedAddressId}
                  setFormModal={setFormModal}
                />
              );
            })}
          </div>
        ) : (
          <AddressEmptyState />
        )}

        {/* Add Address */}
        <Button
          type="button"
          onClick={() =>
            setFormModal({
              open: true,
              mode: "add",
              initialData: null,
            })
          }
          variant="outlined"
          startIcon={<Plus className={SectionIconClass} strokeWidth={2.2} />}
          className="!mt-5 !w-full cursor-pointer border border-dashed !border-border-strong bg-bg-main/40 !text-primary  hover:border-primary hover:bg-primary-light"
        >
          Add New Address
        </Button>
      </DialogContent>

      {/* Actions */}
      <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-border bg-bg-card px-4 pt-3 pb-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-5 sm:pt-3.5 sm:pb-5">
        <Button
          type="button"
          variant="outlined"
          onClick={onClose}
          className="!h-8 !w-full sm:!h-9 sm:!w-auto"
        >
          Cancel
        </Button>

        <Button
          type="button"
          onClick={handleConfirm}
          disabled={!selectedAddressId || isLoading}
          startIcon={<Check size={15} />}
          className="!h-8 !w-full sm:!h-9 sm:!w-auto"
        >
          Confirm Address
        </Button>
      </div>

      {/* Address Form Modal */}
      <AddressFormModal
        open={FormModal.open}
        mode={FormModal.mode}
        initialData={FormModal.initialData}
        onClose={() => setFormModal((prev) => ({ ...prev, open: false }))}
      />
    </Dialog>
  );
};

export default React.memo(AddressModal);
