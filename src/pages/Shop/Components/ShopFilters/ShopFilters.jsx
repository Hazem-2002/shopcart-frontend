import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import { SlidersHorizontal, RotateCcw, Check } from "lucide-react";

// Components
import FilterOption from "./Components/FilterOption";
import FilterSection from "./Components/FilterSection";
import ActiveFilter from "./Components/ActiveFilter";
import Input from "../../../../components/UI/Input";
import Button from "../../../../components/UI/Button";
import NumericStepper from "../../../../components/UI/NumericStepper";
import PriceRangeSlider from "../../../../components/UI/Slider";

// Thunks
import { fetchProductsPriceRange } from "../../../../features/products/thunks/fetchProductsPriceRange";
import { fetchProducts } from "../../../../features/products/thunks/fetchProducts";

// utils
import { queueProductRequest } from "../../../../features/products/utils/productQueue";

// Main Component
const ShopFilters = ({
  filters,
  setFilters,
  lastFiltersApplied,
  setLastFiltersApplied,
  applyFilters,
  setIsQueueLoading,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { categories = [] } = useSelector((store) => store.categories);
  const { subcategories = [] } = useSelector((store) => store.subcategories);
  const { brands = [] } = useSelector((store) => store.brands);
  const { priceRange } = useSelector((store) => store.products);

  const [subcategorySearch, setSubcategorySearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");

  const defaultFilters = {
    search: "",
    categories: [],
    subcategories: [],
    brands: [],
    priceRange: priceRange,
    ratings: [],
    availability: [],
    sort: "-createdAt",
  };

  const hasArrayChanged = (current, last) =>
    current.length !== last.length ||
    current.some((item) => !last.includes(item));

  const hasChanges = useCallback(
    (currentFilters, lastFilters) =>
      currentFilters.search !== lastFilters.search ||
      hasArrayChanged(currentFilters.categories, lastFilters.categories) ||
      hasArrayChanged(
        currentFilters.subcategories,
        lastFilters.subcategories,
      ) ||
      hasArrayChanged(currentFilters.brands, lastFilters.brands) ||
      currentFilters.priceRange.some(
        (price, index) => price !== lastFilters.priceRange[index],
      ) ||
      hasArrayChanged(currentFilters.ratings, lastFilters.ratings) ||
      hasArrayChanged(currentFilters.availability, lastFilters.availability) ||
      currentFilters.sort !== lastFilters.sort,
    [],
  );

  // Helpers
  const updateArrayFilter = useCallback((filterType, value, checked) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: checked
        ? [...prev[filterType], value]
        : prev[filterType].filter((item) => item !== value),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter Subcategories by Selected Categories & Search
  const filteredSubcategories = useMemo(() => {
    const searchTerm = subcategorySearch.trim().toLowerCase();

    return subcategories.filter((subcategory) => {
      const matchesCategory =
        !filters.categories.length ||
        filters.categories.includes(String(subcategory.category?._id));

      const matchesSearch = subcategory.name.toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    });
  }, [subcategories, filters.categories, subcategorySearch]);

  // Filter Brands Search
  const filteredBrands = useMemo(() => {
    return brands.filter((brand) =>
      brand.name.toLowerCase().includes(brandSearch.trim().toLowerCase()),
    );
  }, [brands, brandSearch]);

  // Fetch Products Price Range on Subcategories or Brands Change
  useEffect(() => {
    const selectedSubcategoryIds = filters.subcategories.length
      ? filters.subcategories
      : filteredSubcategories.map(({ _id }) => _id);

    const selectedBrandIds = filters.brands.length
      ? filters.brands
      : filteredBrands.map(({ _id }) => _id);

    dispatch(
      fetchProductsPriceRange({
        "subcategories[in]": selectedSubcategoryIds,
        "brand[in]": selectedBrandIds,
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters.subcategories, filters.brands]);

  // Update filters when the price range changes
  useEffect(() => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      priceRange,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, priceRange]);

  // Keep Subcategories Consistent with Selected Categories
  const handleCategoryChange = (categoryId, checked) => {
    setFilters((prev) => {
      const nextCategories = checked
        ? [...prev.categories, categoryId]
        : prev.categories.filter((id) => id !== categoryId);

      const nextSubcategories = prev.subcategories.filter((id) => {
        const subcategory = subcategories.find((item) => item._id === id);

        return nextCategories.includes(String(subcategory?.category?._id));
      });

      return {
        ...prev,
        categories: nextCategories,
        subcategories: nextSubcategories,
      };
    });
  };

  const sortOptions = [
    { value: "-createdAt", label: "Recommended" },
    { value: "createdAt", label: "Newest Arrivals" },
    { value: "price", label: "Price: Low to High" },
    { value: "-price", label: "Price: High to Low" },
    { value: "-ratingsAverage", label: "Top Rated" },
    { value: "-sold", label: "Best Selling" },
  ];

  // Active Filters
  const activeFilters = useMemo(() => {
    const result = [];

    // Search
    if (filters.search.trim()) {
      result.push({
        key: "search",
        label: `Search: ${filters.search}`,
        remove: () =>
          setFilters((prev) => ({
            ...prev,
            search: "",
          })),
      });
    }

    filters.categories.forEach((id) => {
      const category = categories.find((item) => item._id === id);

      if (category) {
        result.push({
          key: `category-${id}`,
          label: category.name,
          remove: () => updateArrayFilter("categories", id, false),
        });
      }
    });

    filters.subcategories.forEach((id) => {
      const subcategory = subcategories.find((item) => item._id === id);

      if (subcategory) {
        result.push({
          key: `subcategory-${id}`,
          label: subcategory.name,
          remove: () => updateArrayFilter("subcategories", id, false),
        });
      }
    });

    filters.brands.forEach((id) => {
      const brand = brands.find((item) => item._id === id);

      if (brand) {
        result.push({
          key: `brand-${id}`,
          label: brand.name,
          remove: () => updateArrayFilter("brands", id, false),
        });
      }
    });

    filters.ratings.forEach((rating) => {
      result.push({
        key: `rating-${rating}`,
        label: `${rating}+ Stars`,
        remove: () => updateArrayFilter("ratings", rating, false),
      });
    });

    filters.availability.forEach((status) => {
      result.push({
        key: `availability-${status}`,
        label: status === "inStock" ? "In Stock" : "Out of Stock",
        remove: () => updateArrayFilter("availability", status, false),
      });
    });

    if (
      filters.priceRange[0] > priceRange[0] ||
      filters.priceRange[1] < priceRange[1]
    ) {
      result.push({
        key: "price",
        label: `${filters.priceRange[0]} - ${filters.priceRange[1]} EGP`,
        remove: () =>
          setFilters((prev) => ({
            ...prev,
            priceRange: priceRange,
          })),
      });
    }

    // Sort
    if (filters.sort && filters.sort !== "-createdAt") {
      const sortOption = sortOptions.find(
        (option) => option.value === filters.sort,
      );

      if (sortOption) {
        result.push({
          key: "sort",
          label: `Sort: ${sortOption.label}`,
          remove: () =>
            setFilters((prev) => ({
              ...prev,
              sort: "-createdAt",
            })),
        });
      }
    }

    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const getProfuctsGridView = () => {
    const width = window.innerWidth;
    if (width >= 1280) return 16;
    if (width >= 640) return 15;
    if (width >= 480) return 12;

    return 8;
  };

  const clearAllFilters = async () => {
    setFilters({ ...defaultFilters });

    setBrandSearch("");
    setSubcategorySearch("");

    if (hasChanges(lastFiltersApplied, defaultFilters)) {
      await queueProductRequest(
        (signal) =>
          dispatch(
            fetchProducts(
              { page: 1, limit: getProfuctsGridView() },
              { signal },
            ),
          ).unwrap(),
        (length) => setIsQueueLoading(length > 0),
      );
    }

    setLastFiltersApplied({ ...defaultFilters });
  };

  return (
    <aside>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
        <div className="flex min-w-0 items-center gap-2">
          <SlidersHorizontal
            size={16}
            className="shrink-0 text-primary sm:size-[18px]"
          />

          <h2 className="text-sm font-bold text-text-primary sm:text-base">
            Filters
          </h2>

          {activeFilters.length > 0 && (
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
              {activeFilters.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={clearAllFilters}
          disabled={activeFilters.length === 0}
          className="shrink-0 text-[11px] font-medium text-primary cursor-pointer transition-colors hover:text-primary-hover disabled:hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 sm:text-xs"
        >
          Clear All
        </button>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="pb-3 flex flex-wrap gap-1.5 border-b border-border sm:pb-4">
          {activeFilters.map((filter) => (
            <ActiveFilter
              key={filter.key}
              label={filter.label}
              onRemove={filter.remove}
            />
          ))}
        </div>
      )}

      {/* Categories */}
      <FilterSection title="Categories">
        <div className="flex max-h-50 flex-col gap-1.5 overflow-y-auto pr-1">
          {categories.map((category) => (
            <FilterOption
              key={category._id}
              id={`category-${category._id}`}
              label={category.name}
              checked={filters.categories.includes(category._id)}
              onChange={(checked) =>
                handleCategoryChange(category._id, checked)
              }
            />
          ))}

          {categories.length === 0 && (
            <p className="py-2 text-xs text-text-secondary">
              No categories available.
            </p>
          )}
        </div>
      </FilterSection>

      {/* Subcategories */}
      <FilterSection title="Subcategories">
        <Input
          id="subcategory-search"
          type="search"
          value={subcategorySearch}
          onChange={(e) => setSubcategorySearch(e.target.value)}
          placeholder="Search subcategories..."
          className="!h-9 !w-full sm:!h-9.5"
          search={true}
          iconSize={15}
        />

        <div className="flex mt-3 max-h-47 flex-col gap-1.5 overflow-y-auto pr-1">
          {filteredSubcategories.map((subcategory) => (
            <FilterOption
              key={subcategory._id}
              id={`subcategory-${subcategory._id}`}
              label={subcategory.name}
              checked={filters.subcategories.includes(subcategory._id)}
              onChange={(checked) =>
                updateArrayFilter("subcategories", subcategory._id, checked)
              }
            />
          ))}

          {filteredSubcategories.length === 0 && (
            <p className="py-2 text-xs text-text-secondary">
              No subcategories available.
            </p>
          )}
        </div>
      </FilterSection>

      {/* Brands */}
      <FilterSection title="Brands" defaultOpen={false}>
        <Input
          id="brand-search"
          type="search"
          value={brandSearch}
          onChange={(e) => setBrandSearch(e.target.value)}
          placeholder="Search brands..."
          className="!h-9 !w-full sm:!h-9.5"
          search={true}
          iconSize={15}
        />

        <div className="flex mt-3 max-h-49 flex-col gap-2 overflow-y-auto  pr-1">
          {filteredBrands.map((brand) => (
            <FilterOption
              key={brand._id}
              id={`brand-${brand._id}`}
              label={brand.name}
              checked={filters.brands.includes(brand._id)}
              onChange={(checked) =>
                updateArrayFilter("brands", brand._id, checked)
              }
            />
          ))}

          {filteredBrands.length === 0 && (
            <p className="py-2 text-xs text-text-secondary">No brands found.</p>
          )}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="grid grid-cols-2 gap-2">
          <NumericStepper
            id="minimum"
            label="Minimum"
            value={filters.priceRange[0]}
            onChange={(e) => {
              const value = Math.max(
                0,
                Math.min(Number(e.target.value) || 0, filters.priceRange[1]),
              );

              setFilters((prev) => ({
                ...prev,
                priceRange: [value, prev.priceRange[1]],
              }));
            }}
            placeholder="Min"
            min="0"
            max={filters.priceRange[1]}
            step={1}
            disabled={false}
            className="!h-9 !w-full !min-w-0 !rounded-lg sm:!h-10"
            labelClassName="text-[10px] text-text-secondary sm:text-xs"
          />

          <NumericStepper
            id="maximum"
            label="Maximum"
            value={filters.priceRange[1]}
            onChange={(e) => {
              const value = Math.max(
                filters.priceRange[0],
                Math.min(Number(e.target.value) || 0, priceRange[1]),
              );

              setFilters((prev) => ({
                ...prev,
                priceRange: [prev.priceRange[0], value],
              }));
            }}
            placeholder="Max"
            min={filters.priceRange[0]}
            max={priceRange[1]}
            step={1}
            disabled={false}
            className="!h-9 !w-full !min-w-0 !rounded-lg sm:!h-10"
            labelClassName="text-[10px] text-text-secondary sm:text-xs"
          />
        </div>

        <div className="px-2.5 pt-1">
          <PriceRangeSlider
            min={0}
            max={Math.ceil(priceRange[1])}
            step={100}
            value={filters.priceRange}
            onChange={(range) => setFilters({ ...filters, priceRange: range })}
          />
        </div>
      </FilterSection>

      {/* Customer Rating */}
      <FilterSection title="Customer Rating" defaultOpen={false}>
        <div className="mt-3 flex max-h-49 flex-col gap-2 overflow-y-auto  pr-1">
          {[5, 4, 3, 2, 1].map((rating) => (
            <FilterOption
              key={rating}
              id={`rating-${rating}`}
              label={
                <span className="flex min-w-0 items-center gap-1 text-xs sm:text-sm">
                  <span className="whitespace-nowrap text-amber-400">
                    {"★".repeat(rating)}
                    <span className="text-text-secondary/30">
                      {"★".repeat(5 - rating)}
                    </span>
                  </span>
                  <span className="text-text-secondary">& Up</span>
                </span>
              }
              checked={filters.ratings.includes(rating)}
              onChange={(checked) =>
                updateArrayFilter("ratings", rating, checked)
              }
            />
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability" defaultOpen={false}>
        <FilterOption
          label="In Stock"
          id="availability-inStock"
          checked={filters.availability.includes("inStock")}
          onChange={(checked) =>
            updateArrayFilter("availability", "inStock", checked)
          }
        />

        <FilterOption
          label="Out of Stock"
          id="availability-outOfStock"
          checked={filters.availability.includes("outOfStock")}
          onChange={(checked) =>
            updateArrayFilter("availability", "outOfStock", checked)
          }
        />
      </FilterSection>

      {/* Filter Actions */}
      <div className="mt-5 flex items-center justify-end gap-2">
        <Button
          variant="outlined"
          startIcon={<RotateCcw />}
          onClick={clearAllFilters}
          disabled={activeFilters.length === 0}
          className="!w-fit !h-8 lg:!h-9 !text-xs !grow"
        >
          Reset
        </Button>

        <Button
          variant="contained"
          startIcon={<Check />}
          loading={loading}
          onClick={async () => {
            if (hasChanges(filters, lastFiltersApplied)) {
              setLoading(true);
              await applyFilters();
              setLastFiltersApplied({ ...filters });
              setLoading(false);
            }
          }}
          className="!w-fit !h-8 lg:!h-9 !text-xs !grow"
        >
          Apply
        </Button>
      </div>
    </aside>
  );
};

export default React.memo(ShopFilters);
