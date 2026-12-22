import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

// Components
import { Drawer } from "@mui/material";
import ShopFilters from "./Components/ShopFilters/ShopFilters";
import ShopProductsHeader from "./Components/ShopProducts/ShopProductsHeader";
import ShopProducts from "./Components/ShopProducts/ShopProducts";
import Pagination from "../../components/UI/Pagination";

// Thunks
import { fetchProducts } from "../../features/products/thunks/fetchProducts";

// utils
import { queueProductRequest } from "../../features/products/utils/productQueue";

const ShopPage = () => {
  const dispatch = useDispatch();
  const [isQueueLoading, setIsQueueLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { priceRange, totalPages, currentPage, nextPage, prevPage, isLoading } =
    useSelector((store) => store.products);

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const subcategory = searchParams.get("subcategory");
  const brand = searchParams.get("brand");

  const [filters, setFilters] = useState({
    search: "",
    categories: category ? [category] : [],
    subcategories: subcategory ? [subcategory] : [],
    brands: brand ? [brand] : [],
    priceRange: priceRange,
    ratings: [],
    availability: [],
    sort: "",
  });

  const [lastFiltersApplied, setLastFiltersApplied] = useState({ ...filters });

  const getProfuctsGridView = () => {
    const width = window.innerWidth;
    if (width >= 1280) return 16;
    if (width >= 640) return 15;
    if (width >= 480) return 12;

    return 8;
  };

  const applyFilters = async (Filters = filters) => {
    const {
      page = 1,
      limit = getProfuctsGridView() || 10,
      search,
      categories,
      subcategories,
      brands,
      priceRange: selectedPriceRange,
      ratings,
      availability,
      sort,
    } = Filters;

    const productsFilters = {
      ...(page && {
        page,
      }),

      ...(limit && {
        limit,
      }),

      ...(categories.length && {
        "category[in]": categories,
      }),

      ...(subcategories.length && {
        "subcategories[in]": subcategories,
      }),

      ...(brands.length && {
        "brand[in]": brands,
      }),

      ...(selectedPriceRange.length && {
        "price[gte]": selectedPriceRange[0],
        "price[lte]": selectedPriceRange[1],
      }),

      ...(ratings.length && {
        "ratingsAverage[gte]": Math.min(...ratings),
      }),

      ...(availability.includes("inStock") && {
        "quantity[gt]": 0,
      }),

      ...(availability.includes("outOfStock") && {
        "quantity[eq]": 0,
      }),

      ...(search && {
        search,
      }),

      ...(sort && {
        sort,
      }),
    };

    return await queueProductRequest(
      (signal) => dispatch(fetchProducts(productsFilters, { signal })).unwrap(),
      (length) => setIsQueueLoading(length > 0),
    );
  };

  // Default Grid View Based on Screen Width
  const getDefaultGridView = () => {
    const width = window.innerWidth;

    if (width >= 1280) return "4";
    if (width >= 640) return "3";
    if (width >= 480) return "2";

    return "list";
  };

  const [gridView, setGridView] = useState(getDefaultGridView);

  // Scroll to top when Page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // Initial Products Fetch
  useEffect(() => {
    const fetchInitialProducts = async () => {
      await applyFilters({ ...filters, priceRange: [0, 1000000] });
    };

    fetchInitialProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section-container">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[270px_minmax(0,1fr)]">
        {/* Desktop Filters */}
        <aside className="hidden lg:block w-full min-w-0 rounded-xl border border-border bg-bg-card shadow p-3 min-[400px]:p-3.5 sm:p-4 md:p-5">
          <ShopFilters
            filters={filters}
            setFilters={setFilters}
            lastFiltersApplied={lastFiltersApplied}
            setLastFiltersApplied={setLastFiltersApplied}
            applyFilters={applyFilters}
            setIsQueueLoading={setIsQueueLoading}
          />
        </aside>

        {/* Products Section */}
        <main className="min-w-0">
          <section className="flex min-w-0 flex-col gap-5">
            {/* Products Header */}
            <ShopProductsHeader
              filters={filters}
              setFilters={setFilters}
              lastFiltersApplied={lastFiltersApplied}
              setLastFiltersApplied={setLastFiltersApplied}
              applyFilters={applyFilters}
              gridView={gridView}
              setGridView={setGridView}
              setShowMobileFilters={setShowMobileFilters}
            />
            {/* Products Grid */}
            <ShopProducts gridView={gridView} isQueueLoading={isQueueLoading} />
            {/* Pagination */}
            {nextPage || prevPage ? (
              <div className="w-full mt-4">
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, value) => {
                    if (currentPage === value) return;

                    applyFilters?.({
                      ...filters,
                      page: value,
                    });

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  disabled={isLoading}
                />
              </div>
            ) : null}
          </section>
        </main>

        {/* Mobile Filters */}
        <div className="lg:hidden">
          <Drawer
            anchor="right"
            open={showMobileFilters}
            onClose={() => setShowMobileFilters(false)}
            slotProps={{ paper: { className: "!bg-bg-surface" } }}
          >
            <div className="w-[min(90vw,300px)] p-4">
              <ShopFilters
                filters={filters}
                setFilters={setFilters}
                lastFiltersApplied={lastFiltersApplied}
                setLastFiltersApplied={setLastFiltersApplied}
                applyFilters={applyFilters}
                setIsQueueLoading={setIsQueueLoading}
              />
            </div>
          </Drawer>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ShopPage);
