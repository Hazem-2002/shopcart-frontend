import React from "react";

// Icons
import { Package } from "lucide-react";

const ProductSpecifications = ({ product }) => {
  const specifications = [
    ["Brand", product.brand?.name],
    ["Category", product.category?.name],
    ["Subcategory", product.subcategories?.[0]?.name],
    ["SKU", product.sku],
    ["Available Options", product.variants?.length],
    ["Total Stock", product.stock],
  ];

  return (
    <section className="scroll-mt-20 border-t border-border/70 pt-5 min-[375px]:pt-6 sm:scroll-mt-24 sm:pt-10">
      {/* SECTION HEADER */}
      <div className="mb-4 flex min-w-0 items-center gap-2 sm:mb-6 sm:gap-3">
        {/* ICON */}
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary min-[375px]:size-9 sm:size-11 sm:rounded-2xl">
          <Package
            size={16}
            className="min-[375px]:size-[18px] sm:size-[22px]"
          />

          <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-bg-main bg-primary sm:size-2.5" />
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-col">
          <p className="text-[7px] font-bold uppercase tracking-[0.13em] text-primary min-[375px]:text-[8px] sm:text-[10px] sm:tracking-[0.16em]">
            Technical details
          </p>

          <h2 className="mt-0.5 truncate text-sm font-extrabold leading-tight tracking-tight text-text-primary min-[375px]:text-base sm:mt-1 sm:text-xl">
            Specifications
          </h2>
        </div>
      </div>

      {/* SPECIFICATIONS CONTENT */}
      <div className="relative overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3.5 shadow min-[375px]:p-4 min-[400px]:rounded-2xl min-[400px]:p-4 sm:rounded-3xl sm:p-6 lg:p-7">
        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-r-full bg-primary/70" />

        {/* SPECIFICATIONS GRID */}
        <div className="grid min-w-0 grid-cols-1 gap-2 min-[375px]:gap-2.5 min-[400px]:gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {specifications.map(([label, value]) => (
            <div
              key={label}
              className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-border/70 bg-bg-main/50 px-2.5 py-2.5 min-[375px]:gap-3 min-[375px]:rounded-xl min-[375px]:px-3 min-[375px]:py-3 min-[400px]:px-3.5 sm:px-4 sm:py-3.5"
            >
              <span className="shrink-0 text-[9px] font-medium text-text-secondary min-[375px]:text-[10px] sm:text-xs">
                {label}
              </span>

              <span className="min-w-0 break-words text-right text-[10px] font-bold text-text-primary min-[375px]:text-[11px] sm:text-xs">
                {value ?? "—"}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 min-[400px]:mt-4 sm:mt-6 sm:pt-4">
          <div className="size-1.5 shrink-0 rounded-full bg-primary" />

          <span className="text-[8px] font-semibold uppercase tracking-wider text-text-secondary min-[375px]:text-[9px] sm:text-[10px]">
            Product specifications
          </span>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ProductSpecifications);
