import React from "react";

// Icons
import { MapPin } from "lucide-react";

const AddressEmptyState = () => {
  return (
    <div className="flex grow flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-bg-main/50 px-3 py-6 text-center min-[375px]:px-4 min-[375px]:py-7 sm:py-8">
      <div className="mb-2.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary min-[375px]:mb-3 min-[375px]:size-11 min-[375px]:rounded-xl sm:size-12 sm:rounded-2xl">
        <MapPin
          className="size-[18px] min-[375px]:size-5 sm:!size-[22px]"
          strokeWidth={1.8}
        />
      </div>

      <h3 className="text-xs font-semibold leading-5 text-text-primary min-[375px]:text-[13px] sm:text-sm">
        No Saved Addresses
      </h3>

      <p className="mt-1 text-[10px] leading-4 text-text-muted min-[375px]:mt-1.5 min-[375px]:text-[10.5px] sm:text-[11px]">
        Add a delivery address to continue with your order.
      </p>
    </div>
  );
};

export default React.memo(AddressEmptyState);
