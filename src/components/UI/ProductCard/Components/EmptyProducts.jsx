import React from "react";
import { ShoppingBag } from "lucide-react";

const EmptyProducts = () => {
  return (
    <div className="col-span-full flex flex-col items-center justify-center px-3 py-10 text-center min-[400px]:px-4 min-[400px]:py-12 sm:py-14 md:py-16 lg:py-20">
      {/* Icon */}
      <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-primary/5 min-[400px]:mb-5 min-[400px]:size-16 min-[400px]:rounded-2xl sm:size-[72px] md:size-20">
        <ShoppingBag
          className="size-7 text-primary min-[400px]:size-8 sm:size-9"
          strokeWidth={1.5}
        />
      </div>

      {/* Content */}
      <h3 className="text-base font-bold tracking-tight text-primary min-[400px]:text-lg sm:text-xl">
        No Products Available
      </h3>

      <p className="mt-2 text-[11px] leading-relaxed text-secondary min-[400px]:text-xs sm:text-sm sm:leading-6">
        There are no products to display at the moment. Please check back soon!
      </p>
    </div>
  );
};

export default React.memo(EmptyProducts);
