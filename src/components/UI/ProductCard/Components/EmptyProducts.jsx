import React from "react";
import { ShoppingBag } from "lucide-react";

const EmptyProducts = () => {
  return (
    <div className="col-span-full secttion-container w-full">
      <div className="relative isolate flex flex-col items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-bg-surface/80 px-4 py-10 text-center shadow min-[400px]:rounded-2xl min-[400px]:py-12 sm:py-14 md:py-16">
        {/* Icon */}
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-primary/10 bg-primary/[0.07] text-primary shadow-sm min-[400px]:mb-5 min-[400px]:size-16 sm:size-[72px]">
          <ShoppingBag
            className="size-7 min-[400px]:size-8 sm:size-9"
            strokeWidth={1.6}
          />
        </div>

        {/* Content */}
        <h3 className="text-base font-bold tracking-tight text-text-primary min-[400px]:text-lg sm:text-xl">
          No Products Available
        </h3>

        <p className="mt-2 max-w-[340px] text-[11px] leading-[1.8] text-text-secondary min-[400px]:text-xs sm:text-[13px]">
          There are no products to display at the moment. Please check back
          soon!
        </p>

        {/* Bottom Indicator */}
        <div className="mt-5 flex items-center gap-1.5">
          <span className="size-1 rounded-full bg-primary/40" />
          <span className="size-1 rounded-full bg-primary/70" />
          <span className="size-1 rounded-full bg-primary/40" />
        </div>
      </div>
    </div>
  );
};

export default React.memo(EmptyProducts);
