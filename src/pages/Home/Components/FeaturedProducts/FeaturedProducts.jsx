import React, { useState } from "react";
import { useSelector } from "react-redux";

// Components
import ProductCard from "../../../../components/UI/ProductCard/productCard";
import EmptyProducts from "../../../../components/UI/ProductCard/Components/EmptyProducts";
import FiltersSection from "./FiltersSection";

// Skeletons
import ProductCardSkeleton from "../../../../components/UI/ProductCard/Skeletons/ProductCardSkeleton";

// Framer Motion
import { motion } from "framer-motion";

const FeaturedProducts = () => {
  const { isLoading: subcategoriesLoading } = useSelector(
    (store) => store.subcategories,
  );
  const {
    products,
    priceRange,
    isLoading: productsLoading,
  } = useSelector((store) => store.products);

  // Determine the default grid view based on the window width
  const getDefaultGridView = () => {
    const width = window.innerWidth;

    if (width >= 1280) return "5";
    if (width >= 1024) return "4";
    if (width >= 768) return "3";
    if (width >= 640) return "2";

    return "list";
  };

  const [gridView, setGridView] = useState(getDefaultGridView);

  const [filters, setFilters] = useState({
    search: "",
    sort: "-createdAt",
    priceRange: priceRange,
    featured: "all",
    stock: "all",
  });

  const [lastFiltersApplied, setLastFiltersApplied] = useState({ ...filters });

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.075,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="section-container flex flex-col gap-7 text-text-primary">
      {/* Header */}
      <div className="mx-auto flex flex-col items-center px-3 text-center">
        {/* Eyebrow */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 sm:mb-5 sm:gap-2.5 sm:px-3.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-primary sm:text-[10px] sm:tracking-[0.18em] md:text-[11px] md:tracking-[0.2em]">
            Our Collection
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-text-primary min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-[44px]">
          Featured{" "}
          <span className="bg-gradient-to-r from-primary via-primary-active to-primary bg-clip-text text-transparent">
            Products
          </span>
        </h2>

        {/* Description */}
        <p className="mt- text-[11px] leading-5 text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-sm sm:leading-6 md:text-base md:leading-7">
          Discover our carefully curated selection of premium products,
          handpicked to bring you the best quality and value.
        </p>

        {/* Decorative Accent */}
        <div className="mt-5 flex items-center gap-1.5 sm:mt-6">
          <span className="h-1 w-5 rounded-full bg-primary/20 sm:w-6" />
          <span className="h-1 w-8 rounded-full bg-primary sm:w-10" />
          <span className="h-1 w-5 rounded-full bg-primary/20 sm:w-6" />
        </div>
      </div>

      {/* Filter */}
      <FiltersSection
        filters={filters}
        setFilters={setFilters}
        lastFiltersApplied={lastFiltersApplied}
        setLastFiltersApplied={setLastFiltersApplied}
        gridView={gridView}
        setGridView={setGridView}
      />

      {/* Products */}
      <div
        className="!grid gap-4"
        style={{
          gridTemplateColumns: `repeat(${gridView === "list" ? 1 : gridView}, minmax(0, 1fr))`,
        }}
      >
        {productsLoading || subcategoriesLoading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <motion.div
              key={`skeleton-${index}`}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <ProductCardSkeleton />
            </motion.div>
          ))
        ) : products.length > 0 ? (
          products.map((product, index) => (
            <motion.div
              key={product._id + gridView}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <ProductCard product={product} />
            </motion.div>
          ))
        ) : (
          <EmptyProducts />
        )}
      </div>
    </section>
  );
};

export default React.memo(FeaturedProducts);
