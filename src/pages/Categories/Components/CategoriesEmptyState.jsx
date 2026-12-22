import React from "react";

// Icons
import { Search, Shapes, ArrowRight, X } from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

const CategoriesEmptyState = ({ search = "", onClearSearch }) => {
  const hasSearch = Boolean(search.trim());

  return (
    <div className="relative isolate flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-2xl shadow bg-bg-surface px-4 py-10 text-center sm:min-h-[280px] sm:rounded-3xl sm:px-8 sm:py-12">
      {/* Icon */}
      <div className="relative mb-5 flex size-14 items-center justify-center rounded-[18px] bg-primary/[0.08] text-primary sm:mb-6 sm:size-16 sm:rounded-[20px]">
        {hasSearch ? (
          <Search className="size-6 sm:size-7" strokeWidth={1.7} />
        ) : (
          <Shapes className="size-6 sm:size-7" strokeWidth={1.7} />
        )}

        <span className="absolute -right-1 -top-1 size-3 rounded-full border-[3px] border-bg-surface bg-primary/70" />
      </div>

      {/* Content */}
      <div>
        <h3 className="text-[15px] font-bold tracking-tight text-text-primary sm:text-lg">
          {hasSearch ? "No Matching Categories" : "No Categories Available"}
        </h3>

        <p className="mx-auto mt-2 text-[11px] leading-[1.8] text-text-secondary sm:text-sm">
          {hasSearch
            ? `We couldn't find any categories matching "${search.trim()}". Try a different keyword.`
            : "There are no categories to explore right now. New collections will appear here soon."}
        </p>
      </div>

      {/* Clear Search */}
      {hasSearch && onClearSearch && (
        <Button
          type="button"
          variant="outlined"
          onClick={onClearSearch}
          startIcon={
            <X className="size-3.5 transition-transform duration-200 group-hover:rotate-90" />
          }
          endIcon={
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          }
          className="!group !mt-5 sm:!mt-6 "
        >
          Clear Search
        </Button>
      )}
    </div>
  );
};

export default React.memo(CategoriesEmptyState);
