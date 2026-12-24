import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

// Icons
import {
  LayoutGrid,
  Grid2X2,
  Grid3X3,
  PanelsTopLeft,
  List,
  ArrowUpNarrowWide,
  Eye,
  Funnel,
} from "lucide-react";

// Components
import Select from "../../../../components/UI/Select";
import Button from "../../../../components/UI/Button";
import IconButton from "../../../../components/UI/IconButton";
import FilterPanel from "./FilterPanel";

// Thunks
import { fetchProducts } from "../../../../features/products/thunks/fetchProducts";
import { fetchProductsPriceRange } from "../../../../features/products/thunks/fetchProductsPriceRange";

const sortOptions = [
  { value: "-createdAt", label: "Newest" },
  { value: "createdAt", label: "Oldest" },
  { value: "price", label: "Price: Low to High" },
  { value: "-price", label: "Price: High to Low" },
  { value: "name", label: "Name (A-Z)" },
  { value: "-name", label: "Name (Z-A)" },
];

const viewOptions = [
  {
    value: "5",
    icon: LayoutGrid,
    className: "!hidden xl:!flex",
  },
  {
    value: "4",
    icon: PanelsTopLeft,
    className: "!hidden lg:!flex",
  },
  {
    value: "3",
    icon: Grid3X3,
    className: "!hidden md:!flex",
  },
  {
    value: "2",
    icon: Grid2X2,
    className: "!hidden sm:!flex",
  },
  {
    value: "list",
    icon: List,
    className: "!flex",
  },
];

const FiltersSection = ({
  gridView,
  setGridView,
  filters,
  setFilters,
  lastFiltersApplied,
  setLastFiltersApplied,
}) => {
  const dispatch = useDispatch();
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [openFilter, setOpenFilter] = useState(false);
  const { subcategories, isLoading: subcategoriesLoading } = useSelector(
    (store) => store.subcategories,
  );
  const { priceRange } = useSelector((store) => store.products);

  const { count } = useSelector((store) => store.products);

  // Set the limit for the number of products to fetch
  const limit = 10;

  // Set the limit for the number of subcategories to fetch based on the window width
  const subcategoryLimit =
    window.innerWidth < 350
      ? 3
      : window.innerWidth < 768
        ? 4
        : window.innerWidth < 1024
          ? 5
          : 6;

  const getSubcategoryFilters = useMemo(() => {
    if (selectedSubcategory === "others") {
      return {
        "subcategories[nin]": subcategories.map(({ _id }) => _id),
      };
    }

    return { subcategories: selectedSubcategory };
  }, [selectedSubcategory, subcategories]);

  // Apply selected filters
  const applyFiltersHandler = useCallback(
    (updatedFilters = filters) => {
      return dispatch(
        fetchProducts({
          ...getSubcategoryFilters,
          search: updatedFilters.search,
          "priceAfterDiscount[gte]": updatedFilters.priceRange[0],
          "priceAfterDiscount[lte]": updatedFilters.priceRange[1],
          isFeatured:
            updatedFilters.featured === "all"
              ? undefined
              : updatedFilters.featured === "true",
          ...(updatedFilters.stock === "all"
            ? {}
            : updatedFilters.stock === "in-stock"
              ? { "quantity[gte]": 1 }
              : { "quantity[eq]": 0 }),
          limit,
          sort: updatedFilters.sort,
        }),
      );
    },
    [dispatch, filters, getSubcategoryFilters, limit],
  );

  // Set the first subcategory as selected if none is selected
  useEffect(() => {
    if (subcategories?.length > 0 && !selectedSubcategory) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedSubcategory(subcategories[0]._id);
    }
  }, [subcategories, selectedSubcategory]);

  // Fetch products and price range when the selected subcategory changes
  useEffect(() => {
    if (!selectedSubcategory) return;

    applyFiltersHandler({ ...filters, priceRange: [null, null] });

    dispatch(fetchProductsPriceRange(getSubcategoryFilters));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, selectedSubcategory]);

  // Update filters when the price range changes
  useEffect(() => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      priceRange,
    }));

    setLastFiltersApplied((prevFilters) => ({
      ...prevFilters,
      priceRange,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, priceRange]);

  const handleSortChange = (sortValue) => {
    const updatedFilters = {
      ...filters,
      sort: sortValue,
    };

    setFilters(updatedFilters);
    applyFiltersHandler(updatedFilters);
  };

  return (
    <div className="flex flex-col rounded-lg border border-border bg-bg-card p-4 shadow sm:p-5 md:p-6">
      <div className="flex flex-col gap-5 sm:gap-6">
        {/* Subcategory Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {subcategoriesLoading ? (
            Array.from({ length: subcategoryLimit }).map((_, index) => (
              <div
                key={`skeleton-subcategory-${index}`}
                className="h-8 w-25 animate-pulse rounded-full bg-bg-hover"
              />
            ))
          ) : (
            <>
              {subcategories.slice(0, subcategoryLimit).map((subcategory) => (
                <Button
                  key={subcategory._id}
                  variant="outlined"
                  size="auto"
                  active={selectedSubcategory === subcategory._id}
                  onClick={() => setSelectedSubcategory(subcategory._id)}
                >
                  {subcategory.name}
                </Button>
              ))}

              <Button
                type="button"
                variant="outlined"
                size="auto"
                active={selectedSubcategory === "others"}
                onClick={() => setSelectedSubcategory("others")}
              >
                Others
              </Button>
            </>
          )}

          <Button
            type="button"
            component={Link}
            to="/shop"
            variant="outlined"
            size="auto"
            className="md:!ml-auto"
          >
            See All
          </Button>
        </div>

        <hr className="border-0 border-t border-border" />

        {/* View Options */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            <h3 className="text-[11px] font-semibold capitalize text-text-primary min-[400px]:text-xs sm:text-sm">
              View:
            </h3>

            <div className="flex items-center gap-1.5 sm:gap-2">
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
                    aria-pressed={isActive}
                    onClick={() => setGridView(value)}
                    className={className}
                  />
                );
              })}

              <Button
                variant="outlined"
                active={openFilter}
                onClick={() => setOpenFilter((prev) => !prev)}
                className="!min-w-0 !h-8 sm:!h-9 !rounded-md !px-2 sm:!px-3"
                aria-label="Toggle filters"
                aria-expanded={openFilter}
                startIcon={<Funnel strokeWidth={openFilter ? 2.1 : 1.8} />}
                iconSize={16}
              >
                Filters
              </Button>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
            <div className="flex items-center gap-3 max-sm:grow">
              <ArrowUpNarrowWide
                size={20}
                strokeWidth={1.8}
                className="shrink-0"
              />

              <Select
                name="sort"
                value={filters.sort}
                onChange={(event) => handleSortChange(event.target.value)}
                options={sortOptions}
                className="!h-9 max-md:!w-full"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <Eye
                size={20}
                strokeWidth={1.5}
                className="cursor-pointer transition-colors duration-200 hover:text-primary"
              />

              <span className="rounded-full bg-primary-light px-2.5 py-1.5 text-[11px] font-semibold capitalize text-primary min-[400px]:text-xs">
                {count} products
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      <FilterPanel
        open={openFilter}
        filters={filters}
        setFilters={setFilters}
        lastFiltersApplied={lastFiltersApplied}
        setLastFiltersApplied={setLastFiltersApplied}
        applyFiltersHandler={applyFiltersHandler}
      />
    </div>
  );
};

export default React.memo(FiltersSection);
