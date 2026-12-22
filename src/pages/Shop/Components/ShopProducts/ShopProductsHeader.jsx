import React, { useEffect } from "react";

// Icons
import {
  List,
  Grid2X2,
  Grid3X3,
  PanelsTopLeft,
  SlidersHorizontal,
} from "lucide-react";

// Components
import Input from "../../../../components/UI/Input";
import Select from "../../../../components/UI/Select";
import IconButton from "../../../../components/UI/IconButton";

const sortOptions = [
  { value: "-createdAt", label: "Recommended" },
  { value: "createdAt", label: "Newest Arrivals" },
  { value: "price", label: "Price: Low to High" },
  { value: "-price", label: "Price: High to Low" },
  { value: "-ratingsAverage", label: "Top Rated" },
  { value: "-sold", label: "Best Selling" },
];

const viewOptions = [
  {
    value: "4",
    icon: PanelsTopLeft,
    className: "!hidden xl:!flex",
  },
  {
    value: "3",
    icon: Grid3X3,
    className: "!hidden sm:!flex",
  },
  {
    value: "2",
    icon: Grid2X2,
    className: "!hidden min-[480px]:!flex",
  },
  {
    value: "list",
    icon: List,
    className: "!hidden min-[480px]:!flex",
  },
];

const ShopProductsHeader = ({
  filters,
  setFilters,
  lastFiltersApplied,
  setLastFiltersApplied,
  applyFilters,
  gridView,
  setGridView,
  setShowMobileFilters,
}) => {
  // Search
  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value.trim() });
  };

  // Search Submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (lastFiltersApplied.search.trim() === filters.search.trim()) return;

    setLastFiltersApplied({ ...filters });

    applyFilters?.({ ...filters });
  };

  // Sort
  const handleSortChange = (e) => {
    const sort = e.target.value;

    const updatedFilters = { ...filters, sort };

    setFilters(updatedFilters);

    setLastFiltersApplied(updatedFilters);

    applyFilters?.(updatedFilters);
  };

  useEffect(() => {
    setTimeout(() => {
      if (lastFiltersApplied.search.trim() === filters.search.trim()) return;
      setLastFiltersApplied({ ...filters });

      applyFilters?.({ ...filters });
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search]);

  return (
    <div className="space-y-3 rounded-xl border border-border bg-bg-card shadow p-3 sm:space-y-4 sm:p-4">
      {/* Header Content */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 space-y-1 sm:space-y-1.5">
          <h2 className="text-base font-bold tracking-tight text-text-primary sm:text-lg md:text-xl lg:text-2xl">
            Explore Products
          </h2>

          <p className="text-[11px] leading-relaxed text-text-secondary sm:text-xs md:text-sm">
            Discover our latest products and find what you love.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="w-full min-w-0 sm:w-56 sm:shrink-0 md:w-64 lg:w-72"
        >
          <Input
            type="text"
            value={filters.search || ""}
            onChange={handleSearchChange}
            placeholder="Search products..."
            search
            className="!rounded-md lg:!rounded-lg"
          />
        </form>
      </div>

      {/* Products Toolbar */}
      <div className="flex items-center justify-between gap-2 border-t border-border pt-3 sm:gap-3">
        {/* Left Actions */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2 max-lg:grow">
          {/* Sort */}
          <div className="flex min-w-0 max-lg:w-full items-center gap-1.5 sm:gap-2">
            <span className="hidden shrink-0 text-xs font-medium text-text-secondary md:block">
              Sort by
            </span>

            <Select
              name="sort"
              value={filters.sort || "-createdAt"}
              onChange={handleSortChange}
              options={sortOptions}
              className="!w-full !rounded-md sm:!w-41 sm:!max-w-41"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* View Mode */}
          {viewOptions.map(({ value, icon: Icon, className }) => {
            const isActive = gridView === value;

            return (
              <IconButton
                key={value}
                icon={<Icon strokeWidth={isActive ? 2.1 : 1.8} />}
                variant="outlined"
                active={isActive}
                ariaLabel={`View ${
                  value === "list" ? "list" : `${value} columns`
                }`}
                className={className}
                aria-pressed={isActive}
                onClick={() => setGridView(value)}
              />
            );
          })}
          {/* Mobile Filters */}
          <IconButton
            ariaLabel="Toggle mobile filters"
            variant="outlined"
            onClick={() => setShowMobileFilters((prev) => !prev)}
            icon={
              <SlidersHorizontal
                strokeWidth={1.8}
                className="!size-4 sm:!size-[18px]"
              />
            }
            className="max-xs:!bg-primary/2 max-xs:dark:!bg-primary/4 hover:!bg-primary-light/70 lg:!hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ShopProductsHeader);
