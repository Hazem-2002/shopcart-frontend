import React, { useMemo } from "react";

// Icons
import { MessageSquare, Star, BarChart3 } from "lucide-react";

// Components
import CustomRating from "../../../../../components/UI/Rating";

const ProductReviewsSummary = ({
  ratingsAverage = 0,
  ratingsQuantity = 0,
  ratingsDistribution = [],
}) => {
  const ratingCounts = useMemo(() => {
    const counts = [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: 0,
    }));

    ratingsDistribution.forEach(({ rating, count }) => {
      const value = Number(rating);
      const quantity = Number(count) || 0;

      if (!Number.isFinite(value) || value < 1 || value > 5) return;

      const lowerRating = Math.floor(value);
      const upperRating = Math.ceil(value);

      if (lowerRating === upperRating) {
        counts.find((item) => item.rating === value).count += quantity;
        return;
      }

      counts.find((item) => item.rating === lowerRating).count +=
        quantity * 0.5;

      counts.find((item) => item.rating === upperRating).count +=
        quantity * 0.5;
    });

    return counts;
  }, [ratingsDistribution]);

  return (
    <div className="mb-5 flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-bg-surface shadow p-3 min-[375px]:p-4 sm:mb-6 sm:gap-5 sm:rounded-2xl sm:p-5 lg:flex-row lg:items-center lg:gap-6">
      {/* AVERAGE RATING */}
      <div className="flex min-w-0 items-center justify-center gap-2.5 min-[375px]:gap-3 sm:gap-4 lg:w-[155px] lg:shrink-0 lg:flex-col lg:gap-2">
        {/* Rating Value & Stars */}
        <div className="flex shrink-0 flex-col items-center gap-1">
          <span className="text-2xl font-extrabold leading-none tracking-tight tabular-nums text-text-primary min-[375px]:text-3xl sm:text-4xl">
            {Number(ratingsAverage || 0).toFixed(1)}
          </span>

          <CustomRating
            ratingsAverage={ratingsAverage}
            showAverage={false}
            showQuantity={false}
            readOnly
            size="small"
            precision={0.1}
          />
        </div>

        {/* Reviews Count - Desktop */}
        <div className="hidden min-w-0 text-center lg:block">
          <p className="text-[10px] leading-relaxed text-text-secondary">
            Based on
          </p>

          <p className="text-xs font-semibold tabular-nums text-text-primary">
            {ratingsQuantity} {ratingsQuantity === 1 ? "Review" : "Reviews"}
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px w-full shrink-0 bg-border lg:h-24 lg:w-px" />

      {/* RATING BREAKDOWN */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {/* BREAKDOWN HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <BarChart3 size={14} className="shrink-0 text-primary" />

            <h3 className="text-[10px] font-bold text-text-primary sm:text-xs">
              Rating Breakdown
            </h3>
          </div>

          <span className="shrink-0 text-[9px] text-text-secondary sm:text-[10px]">
            Reviews per star
          </span>
        </div>

        {/* RATING ROWS */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {ratingCounts.map(({ rating, count }) => {
            const percentage =
              ratingsQuantity > 0
                ? Math.min((count / ratingsQuantity) * 100, 100)
                : 0;

            return (
              <div
                key={rating}
                className="flex min-w-0 items-center gap-2 sm:gap-2.5"
              >
                {/* STAR LEVEL */}
                <div className="flex w-8 shrink-0 items-center justify-end gap-1">
                  <span className="text-[10px] font-bold tabular-nums text-text-primary sm:text-xs">
                    {rating}
                  </span>

                  <Star
                    size={11}
                    className="shrink-0 fill-amber-400 text-amber-400 sm:size-3"
                  />
                </div>

                {/* PROGRESS BAR */}
                <div
                  role="progressbar"
                  aria-label={`${rating} star reviews`}
                  aria-valuenow={Math.round(percentage)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-bg-main sm:h-2"
                >
                  <div
                    className="h-full rounded-full bg-amber-400 transition-[width] duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                {/* REVIEW COUNT */}
                <div className="flex w-[62px] shrink-0 items-center justify-center gap-1">
                  <span className="text-[10px] font-bold tabular-nums text-text-primary sm:text-xs">
                    {Number(count.toFixed(1))}
                  </span>

                  <span className="text-[9px] text-text-secondary sm:text-[10px]">
                    {count === 1 ? "review" : "reviews"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TOTAL REVIEWS */}
      <div className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-bg-main/60 px-3 py-2 sm:rounded-xl sm:px-3.5 sm:py-2.5 lg:justify-start lg:px-3 lg:py-2">
        <MessageSquare size={14} className="shrink-0 text-primary sm:size-4" />

        <span className="whitespace-nowrap text-[10px] font-semibold tabular-nums text-text-primary sm:text-xs">
          {ratingsQuantity} {ratingsQuantity === 1 ? "Review" : "Reviews"}
        </span>
      </div>
    </div>
  );
};

export default React.memo(ProductReviewsSummary);
