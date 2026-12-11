import React from "react";

const AddressCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-2.5 py-1 min-[375px]:gap-3">
      {[1, 2].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-xl border border-border bg-bg-main p-3 min-[375px]:p-3.5 sm:p-4"
        >
          <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
            <div className="size-7 rounded-lg bg-bg-active min-[375px]:size-8" />
            <div className="h-3 w-24 rounded-full bg-bg-active min-[375px]:w-28" />
          </div>

          <div className="space-y-2.5 pl-1 sm:space-y-3">
            <div className="h-2.5 w-28 rounded-full bg-bg-active min-[375px]:w-32" />
            <div className="h-2.5 w-20 rounded-full bg-bg-active min-[375px]:w-24" />
            <div className="h-2.5 w-4/5 rounded-full bg-bg-active" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(AddressCardSkeleton);
