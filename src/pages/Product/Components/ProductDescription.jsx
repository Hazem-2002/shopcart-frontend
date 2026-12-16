import React from "react";

// Icon
import { FileText } from "lucide-react";

const ProductDescription = ({ product }) => {
  return (
    <section className="scroll-mt-20 border-t border-border/70 pt-5 min-[375px]:pt-6 sm:scroll-mt-24 sm:pt-10">
      {/* SECTION HEADER */}
      <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <FileText
            size={16}
            className="min-[375px]:size-[18px] sm:size-[22px]"
          />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-primary sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-col">
          <p className="text-[7px] font-bold uppercase tracking-[0.13em] text-primary min-[375px]:text-[8px] sm:text-[10px] sm:tracking-[0.16em]">
            Discover the product
          </p>

          <h2 className="mt-0.5 truncate text-sm font-extrabold leading-tight tracking-tight text-text-primary min-[375px]:text-base sm:mt-1 sm:text-xl">
            Product Description
          </h2>
        </div>
      </div>

      {/* DESCRIPTION CONTENT */}
      <div className="relative overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3.5 shadow min-[375px]:p-4 min-[400px]:rounded-2xl min-[400px]:p-4 sm:rounded-3xl sm:p-6 lg:p-7">
        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-r-full bg-primary/70" />

        {/* Description */}
        <p className="whitespace-pre-line break-words pl-1 text-[10px] text-justify leading-[1.9] text-text-secondary min-[375px]:text-[11px] min-[400px]:text-xs min-[400px]:leading-[2] sm:text-sm sm:leading-[2.1]">
          {product.description}
        </p>

        {/* Bottom Accent */}
        <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 sm:mt-6 sm:pt-4">
          <div className="size-1.5 shrink-0 rounded-full bg-primary" />

          <span className="text-[8px] font-semibold uppercase tracking-wider text-text-secondary min-[375px]:text-[9px] sm:text-[10px]">
            Product overview
          </span>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ProductDescription);
