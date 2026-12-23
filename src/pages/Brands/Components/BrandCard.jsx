import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BrandCard = ({ brand }) => {
  const navigate = useNavigate();

  if (!brand) return null;

  return (
    <button
      type="button"
      onClick={() => navigate(`/shop?brand=${brand._id}`)}
      aria-label={`Explore ${brand.name} brand`}
      className="group relative flex w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-bg-surface text-left shadow transition-all duration-300 hover:border-primary/30 hover:shadow-sm min-[400px]:rounded-2xl sm:rounded-2xl"
    >
      {/* Image */}
      <div className="relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden bg-bg-card p-3 min-[400px]:p-4 sm:p-5 lg:p-6">
        <img
          src={brand.image?.image_url}
          alt={brand.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.1] will-change-transform"
        />

        {/* Subtle Image Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Brand Info */}
      <div className="flex min-h-10 min-w-0 items-center justify-between gap-2 px-2.5 py-2 min-[400px]:min-h-11 min-[400px]:px-3 sm:min-h-12 sm:px-3.5 lg:px-4">
        <h3 className="min-w-0 truncate text-[11px] font-semibold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-primary min-[400px]:text-xs sm:text-[13px] lg:text-sm">
          {brand.name}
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

export default React.memo(BrandCard);
