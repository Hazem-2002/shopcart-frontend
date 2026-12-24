import React from "react";
import { useNavigate } from "react-router-dom";

// Icons
import { ArrowUpRight, Sparkles } from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

const FeaturedCategory = ({ category }) => {
  const navigate = useNavigate();

  if (!category) return null;

  return (
    <section className="w-full min-w-0">
      {/* Section Heading */}
      <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-2.5 lg:mb-5">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-inset ring-primary/10 min-[400px]:size-8 sm:rounded-xl sm:size-9">
          <Sparkles
            className="size-3.5 min-[400px]:size-4 sm:size-[18px]"
            strokeWidth={2}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="truncate text-xs font-bold tracking-tight text-text-primary min-[360px]:text-[13px] min-[400px]:text-sm sm:text-base">
            Featured Collection
          </h2>

          <p className="truncate text-[9px] leading-tight text-text-secondary min-[360px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
            Handpicked collection for you
          </p>
        </div>
      </div>

      {/* Featured Card */}
      <button
        type="button"
        onClick={() => navigate(`/categories/${category._id}/subcategories`)}
        aria-label={`Explore ${category.name} collection`}
        className="group relative block w-full min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-border bg-bg-card text-left outline-none duration-300 min-[400px]:rounded-3xl sm:rounded-4xl"
      >
        {/* Image */}
        <div className="relative h-[150px] overflow-hidden min-[360px]:h-[165px] min-[400px]:h-[180px] min-[480px]:h-[195px] sm:h-[220px] md:h-[240px] lg:h-[260px] xl:h-[280px] 2xl:h-[300px]">
          <img
            src={category.image?.image_url}
            alt={category.name}
            loading="lazy"
            className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="flex h-full w-full min-w-0 flex-col items-start justify-around p-3 min-[360px]:p-3.5 min-[400px]:p-4 sm:p-6 md:p-7 lg:p-8 xl:p-9">
            <span className="truncate text-[8px] leading-none font-semibold uppercase tracking-[0.12em] text-white/75 min-[360px]:text-[9px] min-[400px]:text-[10px] sm:text-[11px] sm:tracking-[0.17em] lg:text-xs">
              Discover something new
            </span>

            <h3 className="break-words line-clamp-2 text-lg font-bold leading-none tracking-tight text-white drop-shadow-md min-[360px]:text-xl  min-[400px]:text-[22px] min-[480px]:text-2xl sm:text-3xl lg:text-4xl xl:text-[42px]">
              {category.name}
            </h3>

            <Button
              type="button"
              variant="outlined"
              size="auto"
              className="!bg-primary !text-white !border-primary hover:!bg-primary/90 hover:!text-white"
            >
              <span className="truncate">Explore Collection</span>

              <ArrowUpRight className="size-3 shrink-0 transition-transform will-change-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 min-[400px]:size-3.5 sm:size-4" />
            </Button>
          </div>
        </div>
      </button>
    </section>
  );
};

export default React.memo(FeaturedCategory);
