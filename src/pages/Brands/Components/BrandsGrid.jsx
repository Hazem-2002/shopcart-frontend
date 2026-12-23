import React from "react";
import { Tags } from "lucide-react";

// Components
import BrandCard from "./BrandCard";
import BrandsEmptyState from "./BrandsEmptyState";

const BrandsGrid = ({ brands = [], search = "", onSearchChange }) => {
  return (
    <section className="w-full min-w-0">
      {/* Section Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <h2 className="text-[13px] font-bold tracking-tight text-text-primary min-[400px]:text-sm sm:text-base lg:text-lg">
            Browse All Brands
          </h2>

          <p className="mt-1 text-[10px] leading-relaxed text-text-secondary min-[400px]:text-[11px] sm:text-xs">
            Discover your favorite brands and their collections.
          </p>
        </div>

        {/* Brands Count */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-bg-surface/70 px-2.5 py-1.5 text-[9px] font-medium text-text-secondary min-[400px]:px-3 min-[400px]:text-[10px] sm:py-2 sm:text-[11px]">
          <Tags className="mr-0.5 size-3 shrink-0 text-primary sm:size-3.5" />

          <span className="font-bold tabular-nums text-text-primary">
            {brands.length}
          </span>

          <span>{brands.length === 1 ? "Brand" : "Brands"}</span>
        </div>
      </div>

      {/* Brands Grid */}
      {brands.length > 0 ? (
        <div className="grid min-w-0 items-start gap-2.5 min-[400px]:grid-cols-2 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:gap-5 lg:grid-cols-6">
          {brands.map((brand) => (
            <BrandCard key={brand._id} brand={brand} />
          ))}
        </div>
      ) : (
        <BrandsEmptyState
          search={search}
          onClearSearch={() => onSearchChange?.("")}
        />
      )}
    </section>
  );
};

export default React.memo(BrandsGrid);
