import React from "react";

const SkeletonItem = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-bg-hover ${className}`} />
);

const ProductBreadcrumbSkeleton = () => {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex w-full min-w-0 items-center gap-1 overflow-hidden text-[10px] min-[375px]:gap-1.5 min-[400px]:text-[11px] sm:gap-2 sm:text-xs"
    >
      {/* HOME */}
      <SkeletonItem className="h-2.5 w-7 shrink-0 min-[400px]:h-3 min-[400px]:w-8 sm:h-3.5 sm:w-10" />

      {/* SEPARATOR */}
      <SkeletonItem className="size-2.5 shrink-0 rounded-sm min-[375px]:size-3 min-[400px]:size-3.5 sm:size-4" />

      {/* CATEGORY */}
      <SkeletonItem className="h-2.5 w-14 shrink-0 min-[400px]:h-3 min-[400px]:w-16 sm:h-3.5 sm:w-20" />

      {/* SEPARATOR */}
      <SkeletonItem className="size-2.5 shrink-0 rounded-sm min-[375px]:size-3 min-[400px]:size-3.5 sm:size-4" />

      {/* SUBCATEGORY */}
      <SkeletonItem className="h-2.5 w-16 shrink-0 min-[400px]:h-3 min-[400px]:w-20 sm:h-3.5 sm:w-24" />

      {/* SEPARATOR */}
      <SkeletonItem className="size-2.5 shrink-0 rounded-sm min-[375px]:size-3 min-[400px]:size-3.5 sm:size-4" />

      {/* PRODUCT NAME */}
      <SkeletonItem className="h-2.5 min-w-0 w-20 flex-1 min-[400px]:h-3 min-[400px]:w-24 sm:h-3.5 sm:w-32" />
    </nav>
  );
};

export default React.memo(ProductBreadcrumbSkeleton);
