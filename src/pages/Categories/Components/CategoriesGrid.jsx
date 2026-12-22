import React from "react";
import { Shapes } from "lucide-react";

// Components
import CategoryCard from "./CategoryCard";
import CategoriesEmptyState from "./CategoriesEmptyState";

const CategoriesGrid = ({ categories = [], search = "", onSearchChange }) => {
  return (
    <section className="w-full min-w-0">
      {/* Section Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <h2 className="text-[13px] font-bold tracking-tight text-text-primary min-[400px]:text-sm sm:text-base lg:text-lg">
            Browse All Categories
          </h2>

          <p className="mt-1 text-[10px] leading-relaxed text-text-secondary min-[400px]:text-[11px] sm:text-xs">
            Find the perfect collection for you.
          </p>
        </div>

        {/* Categories Count */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-bg-surface/70 px-2.5 py-1.5 text-[9px] font-medium text-text-secondary min-[400px]:px-3 min-[400px]:text-[10px] sm:py-2 sm:text-[11px]">
          <Shapes className="mr-0.5 size-3 shrink-0 text-primary sm:size-3.5" />

          <span className="font-bold tabular-nums text-text-primary">
            {categories.length}
          </span>

          <span>{categories.length === 1 ? "Category" : "Categories"}</span>
        </div>
      </div>

      {/* Categories Grid */}
      {categories.length > 0 ? (
        <div className="grid min-w-0 min-[400px]:grid-cols-2 items-start gap-2.5 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5">
          {categories.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      ) : (
        <CategoriesEmptyState
          search={search}
          onClearSearch={() => onSearchChange?.("")}
        />
      )}
    </section>
  );
};

export default React.memo(CategoriesGrid);
