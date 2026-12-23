import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

// Components
import BrandsHero from "./Components/BrandsHero";
import BrandsGrid from "./Components/BrandsGrid";

// Skeletons
import BrandsHeroSkeleton from "./Skeletons/BrandsHeroSkeleton";
import BrandsGridSkeleton from "./Skeletons/BrandsGridSkeleton";

const Brands = () => {
  const { brands = [], isLoading } = useSelector((state) => state.brands);

  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const displayedBrands = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (query) {
      return brands.filter((brand) => brand.name.toLowerCase().includes(query));
    }

    return brands;
  }, [brands, search]);

  return (
    <main className="container mx-auto min-h-screen px-3 py-5 min-[375px]:px-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-7 min-[480px]:gap-8 sm:gap-10 lg:gap-12">
        {/* Hero */}
        {isLoading ? (
          <BrandsHeroSkeleton />
        ) : (
          <BrandsHero
            brands={brands}
            search={search}
            onSearchChange={setSearch}
          />
        )}

        {/* Brands Grid */}
        {isLoading ? (
          <BrandsGridSkeleton />
        ) : (
          <BrandsGrid
            brands={displayedBrands}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </div>
    </main>
  );
};

export default React.memo(Brands);
