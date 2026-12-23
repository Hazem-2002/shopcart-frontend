import React from "react";
import { Link } from "react-router-dom";

// Icons
import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";

const SubcategoryCard = ({ subcategory }) => {
  const { _id, name, category } = subcategory;

  return (
    <Link
      to={`/shop?category=${category?._id}&subcategory=${_id}`}
      className="group relative isolate flex min-h-[115px] min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-border/70 bg-bg-surface p-3 shadow transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-sm min-[420px]:min-h-[130px] min-[375px]:rounded-xl min-[375px]:p-3.5 min-[400px]:rounded-xl min-[400px]:p-4 sm:min-h-[148px] sm:rounded-2xl sm:p-5"
    >
      {/* Top Row */}
      <div className="flex min-w-0 items-start justify-between gap-2">
        {/* Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/8 text-primary transition-all duration-300 group-hover:border-primary/20 group-hover:bg-primary group-hover:text-white min-[400px]:size-10 sm:size-11">
          <Layers3
            className="size-[17px] min-[400px]:size-[19px] sm:size-5"
            strokeWidth={1.8}
          />
        </div>

        {/* Arrow */}
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full text-text-secondary/60 transition-all duration-300 group-hover:text-primary min-[400px]:size-8">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="mt-0 flex min-w-0 flex-col gap-1.5">
        {/* Category */}
        {category?.name && (
          <div className="flex min-w-0 items-center gap-1.5">
            <Sparkles
              className="size-2.5 shrink-0 text-primary/70"
              strokeWidth={2}
            />

            <span className="truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-text-secondary min-[400px]:text-[10px]">
              {category.name}
            </span>
          </div>
        )}

        {/* Subcategory Name */}
        <h3 className="line-clamp-2 break-words text-[11px] font-bold leading-snug tracking-tight text-text-primary transition-colors duration-200 group-hover:text-primary min-[375px]:text-xs min-[400px]:text-[13px] sm:text-sm lg:text-base">
          {name}
        </h3>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full bg-primary/60 transition-transform duration-300 group-hover:scale-x-100 min-[400px]:left-4 min-[400px]:right-4" />
    </Link>
  );
};

export default React.memo(SubcategoryCard);
