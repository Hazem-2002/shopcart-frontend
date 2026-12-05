import React from "react";
import { useDispatch, useSelector } from "react-redux";

// Components
import IconButton from "../../../../../components/UI/IconButton";

// Icons
import {
  House,
  UserRound,
  Phone,
  MapPinned,
  Pencil,
  Check,
  Star,
  Trash2,
} from "lucide-react";

// Thunks & Actions
import { deleteAddress } from "../../../../../features/addresses/thunks/deleteAddress";
import {
  optimisticRemoveAddress,
  rollbackDeleteAddress,
} from "../../../../../features/addresses/addressSlice";

// Toast
import { toast } from "react-toastify";

const AddressCard = ({
  address,
  isSelected,
  setSelectedAddress,
  setFormModal,
}) => {
  const dispatch = useDispatch();

  const { addresses } = useSelector((store) => store.addresses);

  const getFullName = (address) =>
    [address.first_name, address.last_name].filter(Boolean).join(" ");

  const getAddressDetails = (address) =>
    [
      address.street,
      address.building && `Building ${address.building}`,
      address.floor && `Floor ${address.floor}`,
      address.apartment && `Apartment ${address.apartment}`,
      address.district,
      address.city,
      address.country,
      address.postal_code && `Postal Code: ${address.postal_code}`,
    ]
      .filter(Boolean)
      .join(", ");

  const handleDelete = async () => {
    const previousAddresses = [...addresses];

    try {
      dispatch(optimisticRemoveAddress(address._id));
      toast.success("Address deleted successfully");
      await dispatch(deleteAddress(address._id)).unwrap();
    } catch (error) {
      dispatch(rollbackDeleteAddress(previousAddresses));
      toast.error(
        error.message || "Failed to delete address. Please try again.",
      );
    }
  };

  return (
    <div
      key={address._id}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onClick={() => setSelectedAddress(address._id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setSelectedAddress(address._id);
        }
      }}
      className={`group relative cursor-pointer rounded-xl border p-2.5 outline-none transition-all duration-200 min-[360px]:p-3 min-[400px]:p-3.5 sm:p-4 ${
        isSelected
          ? "border-primary/60 bg-primary/[0.04] shadow-sm shadow-primary/5 ring-1 ring-primary/15"
          : "border-border bg-bg-card hover:border-primary/40 hover:shadow-sm"
      }`}
    >
      {/* Address Header */}
      <div className="mb-2.5 flex items-center justify-between gap-1.5 min-[360px]:gap-2 sm:mb-3.5">
        {/* Address Info */}
        <div className="flex min-w-0 flex-1 items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5">
          <div
            className={`flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors min-[360px]:size-8 sm:size-9 ${
              isSelected
                ? "bg-primary-light text-primary"
                : "bg-bg-main text-text-muted group-hover:bg-primary-light group-hover:text-primary"
            }`}
          >
            <House
              size={15}
              strokeWidth={1.9}
              className="min-[360px]:size-4 sm:!size-[18px]"
            />
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 min-[360px]:gap-x-1.5 sm:gap-x-2">
            <span className="max-w-full truncate text-[11px] font-bold leading-4 text-text-primary min-[360px]:text-xs min-[400px]:text-[13px] sm:text-sm sm:leading-5">
              {address.title}
            </span>

            {/* Default Badge */}
            {address.isDefault && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary-light px-1.5 py-1 text-[8px] font-semibold leading-none text-primary min-[360px]:px-2 min-[360px]:text-[9px] min-[400px]:text-[10px]">
                <Star
                  className="size-2 min-[360px]:size-2.5"
                  fill="currentColor"
                  strokeWidth={1.8}
                />
                Default
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 min-[360px]:gap-1.5 min-[400px]:gap-2 sm:gap-2.5">
          {/* Edit Button */}
          <IconButton
            type="button"
            onClick={(event) => {
              event.stopPropagation();

              setFormModal({
                open: true,
                mode: "edit",
                initialData: address,
              });
            }}
            icon={
              <Pencil className="size-3 min-[360px]:size-[13px] min-[400px]:size-[14px] sm:!size-4" />
            }
            className="!size-6 !shrink-0 !rounded-lg !border !border-transparent !text-primary transition-all duration-200 hover:!border-primary/20 hover:!bg-primary/10 hover:!text-primary-hover min-[360px]:!size-7 sm:!size-8"
            aria-label="Edit address"
          />

          {/* Delete Button */}
          <IconButton
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleDelete();
            }}
            icon={
              <Trash2 className="size-3 min-[360px]:size-[13px] min-[400px]:size-[14px] sm:!size-4" />
            }
            className="!size-6 !shrink-0 !rounded-lg !border !border-transparent !text-danger transition-all duration-200 hover:!border-danger/20 hover:!bg-danger/10 hover:!text-danger-hover min-[360px]:!size-7 sm:!size-8"
            aria-label="Delete address"
          />

          {/* Selection Indicator */}
          <div
            className={`flex size-4 shrink-0 items-center justify-center rounded-full border transition-all duration-200 min-[360px]:size-[17px] min-[400px]:size-[18px] sm:size-5 ${
              isSelected
                ? "border-primary bg-primary text-white shadow-sm shadow-primary/20"
                : "border-border-strong bg-bg-card group-hover:border-primary/60"
            }`}
          >
            {isSelected && (
              <Check
                className="size-2 min-[360px]:size-2.5 min-[400px]:size-[11px] sm:!size-[13px]"
                strokeWidth={3}
              />
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mb-2.5 border-t border-border min-[360px]:mb-3" />

      {/* Address Details */}
      <div className="space-y-1.5 min-[360px]:space-y-2 min-[400px]:space-y-2.5 sm:space-y-3">
        {/* Full Name */}
        <div className="flex min-w-0 items-start gap-1.5 min-[360px]:gap-2 min-[400px]:gap-2.5">
          <UserRound
            className="mt-0.5 size-3 shrink-0 text-text-muted min-[360px]:size-[13px] min-[400px]:size-[14px] sm:!size-4"
            strokeWidth={1.9}
          />

          <span className="min-w-0 break-words text-[11px] font-medium leading-[1.5] text-text-secondary min-[360px]:text-xs min-[400px]:text-[13px] sm:text-sm">
            {getFullName(address)}
          </span>
        </div>

        {/* Phone */}
        {address.phone_number && (
          <div className="flex min-w-0 items-start gap-1.5 min-[360px]:gap-2 min-[400px]:gap-2.5">
            <Phone
              className="mt-0.5 size-3 shrink-0 text-text-muted min-[360px]:size-[13px] min-[400px]:size-[14px] sm:!size-4"
              strokeWidth={1.9}
            />

            <span className="min-w-0 break-all text-[11px] leading-[1.5] text-text-secondary min-[360px]:text-xs min-[400px]:text-[13px] sm:text-sm">
              {address.phone_number}
            </span>
          </div>
        )}

        {/* Address */}
        <div className="flex min-w-0 items-start gap-1.5 min-[360px]:gap-2 min-[400px]:gap-2.5">
          <MapPinned
            className="mt-0.5 size-3 shrink-0 text-text-muted min-[360px]:size-[13px] min-[400px]:size-[14px] sm:!size-4"
            strokeWidth={1.9}
          />

          <span className="min-w-0 break-words text-[11px] leading-[1.6] text-text-secondary min-[360px]:text-xs min-[400px]:text-[13px] sm:text-sm">
            {getAddressDetails(address)}
          </span>
        </div>
      </div>

      {/* Selected Label */}
      {isSelected && (
        <div className="mt-2.5 min-[360px]:mt-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-light px-2 py-1 text-[9px] font-semibold text-primary min-[360px]:text-[10px] sm:text-[11px]">
            <Check className="size-2.5 sm:size-3" strokeWidth={2.5} />
            Selected for delivery
          </span>
        </div>
      )}
    </div>
  );
};

export default React.memo(AddressCard);
