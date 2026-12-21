import React from "react";

// Icons
import { MapPin, Plus } from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

const EmptyAddressBook = ({ addressFormDataHandler }) => {
  return (
    <section className="flex flex-col items-center justify-center rounded-xl border border-border bg-bg-surface px-3 py-8 text-center shadow min-[360px]:px-4 min-[360px]:py-10 min-[375px]:px-5 min-[375px]:py-12 sm:py-14 lg:py-16">
      {/* Icon */}
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[360px]:size-12 min-[375px]:size-14 sm:size-16">
        <MapPin
          className="size-[18px] min-[360px]:size-5 min-[375px]:size-6 sm:size-7"
          strokeWidth={1.8}
        />
      </div>

      {/* Text */}
      <h3 className="mt-3.5 text-[13px] font-bold leading-tight tracking-tight text-text-primary min-[360px]:mt-4 min-[375px]:mt-5 min-[375px]:text-sm sm:text-base">
        No saved addresses yet
      </h3>

      <p className="mt-2 text-[11px] leading-5 text-text-secondary min-[375px]:text-xs min-[375px]:leading-6 sm:text-sm">
        Add your first delivery address to make your checkout experience faster.
      </p>

      {/* Add Address Button */}
      <Button
        type="button"
        variant="contained"
        onClick={() => addressFormDataHandler({ open: true, mode: "add" })}
        startIcon={
          <Plus
            className="!size-3 min-[375px]:!size-3.5 sm:!size-4"
            strokeWidth={2.2}
          />
        }
        className="!mt-4 min-[360px]:!mt-5"
      >
        <span className="whitespace-nowrap">Add New Address</span>
      </Button>
    </section>
  );
};

export default React.memo(EmptyAddressBook);
