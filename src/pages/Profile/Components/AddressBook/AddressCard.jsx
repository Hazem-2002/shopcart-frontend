import React from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import {
  Home,
  BriefcaseBusiness,
  MapPin,
  Phone,
  Mail,
  Pencil,
  Trash2,
  Check,
  ShieldCheck,
} from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

// Actions
import { setSelectedAddress } from "../../../../features/addresses/addressSlice";

const AddressCard = ({ address, addressFormDataHandler, handleDelete }) => {
  const dispatch = useDispatch();

  const selectedAddress = useSelector(
    (store) => store.addresses.selectedAddress,
  );

  const {
    _id,
    title,
    first_name,
    last_name,
    phone_number,
    email,
    country,
    city,
    district,
    street,
    building,
    apartment,
    floor,
    postal_code,
    isDefault,
  } = address;

  const AddressIcon =
    title?.toLowerCase() === "home"
      ? Home
      : title?.toLowerCase() === "work"
        ? BriefcaseBusiness
        : MapPin;

  const fullAddress = [street, district, city, country]
    .filter(Boolean)
    .join(", ");

  const addressDetails = [
    building && `Building ${building}`,
    floor && `Floor ${floor}`,
    apartment && `Apartment ${apartment}`,
    postal_code && `Postal Code ${postal_code}`,
  ].filter(Boolean);

  const isSelected = selectedAddress?._id.toString() === _id.toString();

  const handleSelect = () => {
    dispatch(setSelectedAddress(_id.toString()));
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-xl border shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
        isSelected
          ? "border-primary/30 bg-bg-main/50 dark:bg-primary/[0.012]"
          : "border-border bg-bg-surface hover:border-primary/25 hover:bg-bg-main/20 hover:dark:bg-primary/[0.008]"
      }`}
    >
      <div className="space-y-4 p-3 min-[375px]:p-4 sm:p-5">
        {/* Header */}
        <div className="flex min-w-0 items-center justify-between gap-2">
          {/* Address Icon & Information */}
          <div className="flex min-w-0 flex-1 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
            <div
              className={`flex size-8 shrink-0 items-center justify-center rounded-xl border border-border transition-colors min-[375px]:size-9 sm:size-10 lg:size-11 ${
                isSelected
                  ? "border-primary/25 bg-primary/10 text-primary"
                  : "bg-bg-main dark:bg-bg-main/20 text-text-secondary group-hover:bg-primary/5 group-hover:text-primary"
              }`}
            >
              <AddressIcon
                strokeWidth={1.8}
                className="size-4 min-[375px]:size-[17px] sm:size-[18px] lg:size-5"
              />
            </div>

            <div className="min-w-0 grow">
              <h3 className="truncate text-xs font-bold leading-tight tracking-tight text-text-primary min-[375px]:text-[13px] sm:text-sm">
                {title || "Address"}
              </h3>

              <p className="mt-0.5 truncate text-[10px] leading-tight text-text-secondary min-[375px]:text-[11px] sm:text-xs">
                Delivery address
              </p>
            </div>
          </div>

          {/* Address Status */}
          <div className="flex shrink-0 items-center gap-1.5 min-[375px]:gap-2 sm:gap-2.5">
            {isDefault && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap text-[9px] font-medium leading-none text-primary min-[375px]:text-[10px] sm:text-[11px]">
                <ShieldCheck className="size-3 shrink-0 min-[375px]:size-[13px]" />
                Default
              </span>
            )}

            {isSelected && (
              <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-primary text-white min-[375px]:size-4 sm:size-5">
                <Check
                  className="size-2 min-[375px]:size-2.5 sm:size-3"
                  strokeWidth={2.5}
                />
              </span>
            )}
          </div>
        </div>

        {/* Recipient */}
        <div className="min-w-0 border-b border-border/70 pb-2.5 min-[375px]:pb-3">
          <p className="break-words text-xs font-semibold leading-tight text-text-primary capitalize min-[375px]:text-[13px] sm:text-sm">
            {first_name} {last_name}
          </p>

          <div className="mt-2 flex min-w-0 flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center min-[480px]:gap-x-4 min-[480px]:gap-y-2 sm:gap-x-5">
            {/* Phone */}
            <div className="flex min-w-0 items-center gap-1.5 text-text-secondary min-[375px]:gap-2">
              <Phone className="size-3 shrink-0 text-primary min-[375px]:size-[13px] sm:size-3.5" />

              <span className="min-w-0 truncate text-[10px] leading-tight min-[375px]:text-[11px] sm:text-xs">
                {phone_number}
              </span>
            </div>

            {/* Email */}
            <div className="flex min-w-0 items-center gap-1.5 text-text-secondary min-[375px]:gap-2">
              <Mail className="size-3 shrink-0 text-primary min-[375px]:size-[13px] sm:size-3.5" />

              <span
                className="min-w-0 truncate text-[10px] leading-normal min-[375px]:text-[11px] sm:text-xs"
                title={email}
              >
                {email}
              </span>
            </div>
          </div>
        </div>

        {/* Address Details */}
        <div className="flex min-w-0 gap-2 min-[375px]:gap-2.5 sm:gap-3">
          <MapPin className="mt-0.5 size-[13px] shrink-0 text-primary min-[375px]:size-3.5 sm:size-4" />

          <div className="min-w-0 flex-1">
            <p className="break-words text-[10px] leading-relaxed text-text-primary min-[375px]:text-[11px] sm:text-xs">
              {fullAddress}
            </p>

            {addressDetails.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 min-[375px]:gap-2 sm:mt-2.5">
                {addressDetails.map((detail) => (
                  <span
                    key={detail}
                    className="inline-flex max-w-full items-center rounded-full border border-border bg-bg-main px-2 py-1 text-[9px] font-semibold leading-tight text-text-secondary dark:bg-bg-main/20 min-[375px]:px-2.5 min-[375px]:text-[10px] sm:py-1.5 sm:text-[11px]"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 border-t border-border/70 pt-3">
          <Button
            type="button"
            variant="outlined"
            onClick={(e) => {
              e.stopPropagation();
              addressFormDataHandler({
                open: true,
                mode: "edit",
                initialData: address,
              });
            }}
            aria-label="Edit address"
            startIcon={<Pencil size={14} />}
            className="!h-8 !min-w-0 !grow !border-primary/10 !bg-primary/6 dark:!bg-primary/8 !px-2 !text-[clamp(10px,2.8vw,12px)] !font-semibold !text-primary/90 hover:!border-primary/15 hover:!bg-primary/8 hover:dark:!bg-primary/10 hover:!text-primary/80 sm:!h-9 sm:!flex-none sm:!px-4"
          >
            Edit
          </Button>

          <Button
            type="button"
            variant="outlined"
            onClick={async (e) => {
              e.stopPropagation();
              handleDelete(_id);
            }}
            aria-label="Delete address"
            startIcon={<Trash2 size={14} />}
            className="!h-8 !min-w-0 !grow !border-danger/10 !bg-danger/6 dark:!bg-danger/8 !px-2 !text-[clamp(10px,2.8vw,12px)] !font-semibold !text-danger/60 hover:!border-danger/15 hover:!bg-danger/8 hover:dark:!bg-danger/10 hover:!text-danger/60 sm:!h-9 sm:!flex-none sm:!px-4"
          >
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
};

export default React.memo(AddressCard);
