import React, { useState } from "react";

// Icons
import { MapPin, Pencil, Phone, UserRound, Home } from "lucide-react";

// Components
import AddressModal from "../../../components/UI/AddressModal/AddressModal";

const CheckoutAddress = ({ address }) => {
  const [openAddressModal, setOpenAddressModal] = useState(false);
  if (!address) return null;

  const fullName = [address.first_name, address.last_name]
    .filter(Boolean)
    .join(" ");

  const addressDetails = [
    address.street,
    address.building && `Building ${address.building}`,
    address.floor && `Floor ${address.floor}`,
    address.apartment && `Apartment ${address.apartment}`,
  ]
    .filter(Boolean)
    .join(", ");

  const locationDetails = [
    address.district,
    address.city,
    address.postal_code,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg-card shadow">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-bg-surface px-3 py-2.5 min-[375px]:px-3.5 min-[400px]:px-4 min-[400px]:py-3 sm:px-5 sm:py-3.5">
        <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9">
            <MapPin
              className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
              strokeWidth={1.8}
            />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-[11px] font-semibold leading-4 text-text-primary min-[375px]:text-xs min-[400px]:text-[13px] sm:text-sm">
              Delivery Address
            </h2>

            <p className="mt-0.5 truncate text-[9px] leading-3 text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
              Your order will be delivered here
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpenAddressModal((prev) => !prev)}
          className="flex shrink-0 items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[9px] font-semibold text-primary cursor-pointer transition-colors hover:text-primary/85 min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-[10px] min-[400px]:rounded-lg min-[400px]:text-[11px] sm:gap-2 sm:px-2.5 sm:text-xs"
        >
          <Pencil
            className="size-2.5 min-[375px]:size-3 min-[400px]:size-3.5"
            strokeWidth={2}
          />
          Change
        </button>
      </div>

      {/* Address Content */}
      <div className="space-y-3 px-3 py-3 min-[375px]:space-y-3.5 min-[375px]:px-3.5 min-[400px]:px-4 sm:space-y-4 sm:px-5 sm:py-4">
        {/* Recipient Information */}
        <div className="flex min-w-0 items-start gap-2 min-[375px]:gap-2.5 sm:gap-3">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-bg-secondary text-text-secondary min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9">
            <UserRound
              className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
              strokeWidth={1.8}
            />
          </div>

          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex flex-wrap items-center gap-1 min-[375px]:gap-1.5">
              <p className="max-w-full break-words text-[10px] font-semibold leading-4 text-text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-sm">
                {fullName}
              </p>

              {address.title && (
                <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-[8px] font-medium leading-3 text-primary min-[375px]:text-[9px] sm:text-[10px]">
                  <Home className="size-2 min-[375px]:size-2.5" />
                  {address.title}
                </span>
              )}

              {address.isDefault && (
                <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-medium leading-3 text-emerald-600 min-[375px]:text-[9px] sm:text-[10px] dark:text-emerald-400">
                  Default
                </span>
              )}
            </div>

            {address.phone_number && (
              <div className="mt-1 flex min-w-0 items-center gap-1.5 text-[9px] leading-4 text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
                <Phone className="size-2.5 shrink-0 min-[375px]:size-3 sm:size-3.5" />
                <span className="truncate">{address.phone_number}</span>
              </div>
            )}
          </div>
        </div>

        {/* Address Information */}
        {(addressDetails || locationDetails) && (
          <div className="flex min-w-0 items-start gap-2 border-t border-border pt-3 min-[375px]:gap-2.5 min-[375px]:pt-3.5 sm:gap-3 sm:pt-4">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-bg-secondary text-text-secondary min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9">
              <MapPin
                className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
                strokeWidth={1.8}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-0.5 pt-0.5 min-[375px]:space-y-1">
              {addressDetails && (
                <p className="break-words text-[9px] leading-relaxed text-text-primary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
                  {addressDetails}
                </p>
              )}

              {locationDetails && (
                <p className="break-words text-[9px] leading-relaxed text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
                  {locationDetails}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <AddressModal
        open={openAddressModal}
        onClose={() => setOpenAddressModal(false)}
      />
    </section>
  );
};

export default React.memo(CheckoutAddress);
