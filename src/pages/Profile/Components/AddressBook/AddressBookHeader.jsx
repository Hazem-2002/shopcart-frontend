import React from "react";

// Icons
import { MapPin, Plus, ShieldCheck } from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

const AddressBookHeader = ({ addressesCount = 0, addressFormDataHandler }) => {
  return (
    <div className="relative flex flex-col gap-4 border-b border-border bg-bg-surface p-3 min-[480px]:gap-5 min-[375px]:p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 lg:gap-6 lg:p-6">
      {/* Title & Description */}
      <div className="flex min-w-0 flex-1 items-start gap-2.5 min-[375px]:gap-3 min-[480px]:gap-3.5 sm:gap-4">
        {/* Icon */}
        <div className="relative mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary min-[375px]:size-10 sm:mt-0 sm:size-11 lg:size-12">
          <MapPin
            size={17}
            strokeWidth={1.8}
            className="min-[375px]:size-[19px] min-[480px]:size-5 sm:size-[22px]"
          />

          <span className="absolute -bottom-1 -right-1 flex size-[17px] items-center justify-center rounded-full border-2 border-bg-surface bg-primary text-white min-[375px]:size-[18px]">
            <ShieldCheck
              size={9}
              strokeWidth={2.5}
              className="min-[375px]:size-[10px]"
            />
          </span>
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:justify-start sm:gap-x-2.5">
            <h2 className="text-[13px] font-bold leading-tight tracking-tight text-text-primary min-[375px]:text-sm min-[480px]:text-[15px] sm:text-base">
              Address Book
            </h2>

            <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-bg-main px-1.5 py-0.5 text-[9px] font-semibold leading-4 tabular-nums text-text-secondary dark:bg-bg-main/20 min-[375px]:px-2 min-[375px]:text-[10px]">
              {addressesCount} {addressesCount === 1 ? "Address" : "Addresses"}
            </span>
          </div>

          <p className="mt-1 text-[10px] leading-[1.6] text-text-secondary min-[375px]:text-[11px] min-[480px]:text-xs sm:mt-1.5">
            Manage your saved addresses and choose where your orders are
            delivered.
          </p>
        </div>
      </div>

      {/* Add Address Button */}
      <Button
        variant="contained"
        startIcon={
          <Plus
            size={14}
            strokeWidth={2.2}
            className="shrink-0 min-[375px]:size-[15px] sm:size-4 lg:size-[17px]"
          />
        }
        onClick={() =>
          addressFormDataHandler({
            open: true,
            mode: "add",
            initialData: null,
          })
        }
      >
        Add New Address
      </Button>
    </div>
  );
};

export default React.memo(AddressBookHeader);
