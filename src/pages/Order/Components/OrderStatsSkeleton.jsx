import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const OrderStatsSkeleton = () => {
  return (
    <section className="grid min-w-0 grid-cols-2 gap-2 min-[375px]:gap-2.5 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <article
          key={index}
          className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-bg-card p-2.5 shadow min-[375px]:rounded-xl min-[375px]:p-3 min-[400px]:p-3.5 sm:rounded-2xl sm:p-4"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2">
            <SkeletonItem className="h-2.5 w-14 min-[375px]:w-16 min-[400px]:w-20 sm:h-3 sm:w-24" />

            <SkeletonItem className="size-7 shrink-0 rounded-lg min-[375px]:size-8 min-[400px]:size-9 sm:size-10 sm:rounded-xl" />
          </div>

          {/* VALUE */}
          <div className="mt-3 min-[400px]:mt-3.5 sm:mt-4">
            <SkeletonItem className="h-5 w-12 min-[375px]:h-[22px] min-[375px]:w-14 min-[400px]:h-6 min-[400px]:w-16 sm:h-7 sm:w-20" />

            {/* DESCRIPTION */}
            <SkeletonItem className="mt-1.5 h-2 w-20 min-[375px]:w-24 min-[400px]:w-28 sm:mt-2 sm:h-2.5 sm:w-32" />
          </div>
        </article>
      ))}
    </section>
  );
};

export default React.memo(OrderStatsSkeleton);
