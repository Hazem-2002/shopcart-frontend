import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  if (!category) return null;

  return (
    <button
      type="button"
      onClick={() => navigate(`/categories/${category._id}/subcategories`)}
      aria-label={`Explore ${category.name} category`}
      className="group relative flex flex-col w-full min-w-0 cursor-pointer overflow-hidden rounded-xl border border-border bg-bg-surface text-left shadow transition-all duration-300 hover:border-primary/30 hover:shadow-sm min-[400px]:rounded-2xl sm:rounded-2xl"
    >
      {/* Image */}
      <div className="relative shrink-0 aspect-[4/3] w-full overflow-hidden bg-bg-card">
        <img
          src={category.image?.image_url}
          alt={category.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.1] will-change-transform"
        />

        {/* Subtle Image Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Category Info */}
      <div className="flex min-h-10 min-w-0 items-center justify-between gap-2 px-2.5 py-2 min-[400px]:min-h-11 min-[400px]:px-3 sm:min-h-12 sm:px-3.5 lg:px-4">
        <h3 className="min-w-0 truncate text-[11px] font-semibold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-primary min-[400px]:text-xs sm:text-[13px] lg:text-sm">
          {category.name}
        </h3>

        <span className="flex size-6 shrink-0 items-center justify-center rounded-md text-text-secondary/60 transition-all duration-300 group-hover:text-primary min-[400px]:size-7 sm:rounded-lg">
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 will-change-transform sm:size-4"
            strokeWidth={1.8}
          />
        </span>
      </div>
    </button>
  );
};

export default React.memo(CategoryCard);
