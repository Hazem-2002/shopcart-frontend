import React, { useState } from "react";
import { useSelector } from "react-redux";

// Components
import Button from "../../../../components/UI/Button";
import AddressModal from "../AddressModal/AddressModal";
import AddressFormModal from "../AddressFormModal/AddressFormModal";

// Icons
import {
  MapPin,
  Phone,
  UserRound,
  House,
  Plus,
  ChevronRight,
  MapPinned,
} from "lucide-react";

const DeliveryAddress = () => {
  const [open, setOpen] = useState(false);
  const [OpenFormModal, setOpenFormModal] = useState(false);
  const { selectedAddress } = useSelector((store) => store.addresses);

  const addressDetails = [
    selectedAddress?.street,
    selectedAddress?.building && `Building ${selectedAddress.building}`,
    selectedAddress?.floor && `Floor ${selectedAddress.floor}`,
    selectedAddress?.apartment && `Apartment ${selectedAddress.apartment}`,
    selectedAddress?.district,
    selectedAddress?.city,
    selectedAddress?.country,
    selectedAddress?.postal_code &&
      `Postal Code: ${selectedAddress.postal_code}`,
  ]
    .filter(Boolean)
    .join(", ");

  const fullName = [selectedAddress?.first_name, selectedAddress?.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className="min-w-0 rounded-xl border border-border shadow bg-bg-card p-3 min-[375px]:p-3.5 sm:p-4 lg:p-5">
      {/* Header */}
      <div className="mb-4 flex w-full items-center gap-2 sm:gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary min-[375px]:size-9 sm:size-10 sm:rounded-xl">
          <MapPin size={17} className="sm:size-[19px]" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <h3 className="min-w-0 truncate text-xs font-semibold leading-tight text-text-primary min-[375px]:text-sm sm:text-base">
              Delivery Address
            </h3>

            {selectedAddress && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap text-[10px] font-semibold leading-4 text-primary transition-colors hover:text-primary-hover min-[375px]:text-[12px] sm:gap-0.5 sm:text-[13px]"
              >
                Change
                <ChevronRight
                  size={11}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 min-[375px]:size-3 sm:size-[14px]"
                />
              </button>
            )}
          </div>

          <p className="mt-0.5 text-[10px] leading-relaxed text-text-muted min-[375px]:text-[11px] sm:text-xs">
            Where should we deliver your order?
          </p>
        </div>
      </div>

      {/* Selected Address */}
      {selectedAddress ? (
        <div className="w-full min-w-0 rounded-xl border border-border bg-bg-main p-3 sm:p-3.5 lg:p-4">
          {/* Address Title */}
          <div className="mb-3 flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <House size={14} className="shrink-0 text-primary sm:size-4" />

              <span className="min-w-0 break-words text-xs font-semibold text-text-primary sm:text-sm">
                {selectedAddress.title}
              </span>
            </div>

            {selectedAddress.isDefault && (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-primary-light px-2 py-1 text-[9px] font-semibold text-primary sm:px-2.5 sm:text-[10px]">
                Default
              </span>
            )}
          </div>

          {/* Recipient Info */}
          <div className="space-y-2.5">
            {fullName && (
              <div className="flex min-w-0 items-start gap-2">
                <UserRound
                  size={13}
                  className="mt-0.5 shrink-0 text-text-muted sm:size-[15px]"
                />

                <span className="min-w-0 break-words text-xs font-medium leading-relaxed text-text-secondary sm:text-sm">
                  {fullName}
                </span>
              </div>
            )}

            {selectedAddress?.phone_number && (
              <div className="flex min-w-0 items-start gap-2">
                <Phone
                  size={13}
                  className="mt-0.5 shrink-0 text-text-muted sm:size-[15px]"
                />

                <span className="min-w-0 break-all text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {selectedAddress.phone_number}
                </span>
              </div>
            )}

            {addressDetails && (
              <div className="flex min-w-0 items-start gap-2">
                <MapPinned
                  size={13}
                  className="mt-0.5 shrink-0 text-text-muted sm:size-[15px]"
                />

                <span className="min-w-0 break-words text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {addressDetails}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="flex w-full flex-col items-center rounded-xl border border-dashed border-border-strong bg-bg-main px-3 py-5 text-center min-[375px]:px-4 min-[375px]:py-6">
          <div className="mb-2.5 flex size-10 items-center justify-center rounded-full bg-primary-light text-primary min-[375px]:mb-3 min-[375px]:size-12">
            <MapPin size={21} className="size-[18px] min-[375px]:size-[21px]" />
          </div>

          <h4 className="text-xs font-semibold text-text-primary min-[375px]:text-sm">
            No Delivery Address
          </h4>

          <p className="mt-1 max-w-[230px] text-[11px] leading-relaxed text-text-muted min-[375px]:text-xs">
            Add a delivery address to continue with your order.
          </p>

          <Button
            type="button"
            onClick={() => setOpenFormModal(true)}
            startIcon={
              <Plus size={15} className="size-[13px] min-[375px]:size-[15px]" />
            }
            className="!mt-3 !px-3.5 !py-2 !text-[11px] min-[375px]:!mt-4 min-[375px]:!px-4 min-[375px]:!py-2.5 min-[375px]:!text-xs"
          >
            Add Address
          </Button>
        </div>
      )}
      <AddressModal open={open} onClose={() => setOpen(false)} />
      <AddressFormModal
        open={OpenFormModal}
        onClose={() => setOpenFormModal(false)}
      />
    </aside>
  );
};

export default React.memo(DeliveryAddress);
