import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

// Components
import CategoriesHero from "./Components/CategoriesHero";
import FeaturedCategory from "./Components/FeaturedCategory";
import CategoriesGrid from "./Components/CategoriesGrid";

// Skeletons
import CategoriesHeroSkeleton from "./Skeletons/CategoriesHeroSkeleton";
import FeaturedCategorySkeleton from "./Skeletons/FeaturedCategorySkeleton";
import CategoriesGridSkeleton from "./Skeletons/CategoriesGridSkeleton";

const Categories = () => {
  const { categories = [], isLoading } = useSelector(
    (state) => state.categories,
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Keep all categories unless a featured category is explicitly selected.
  const featuredCategory = categories[0];

  const displayedCategories = useMemo(() => {
    if (search.trim()) {
      return categories.filter((category) =>
        category.name.toLowerCase().includes(search.trim().toLowerCase()),
      );
    }
    return categories;
  }, [categories, search]);

  return (
    <main className="container mx-auto min-h-screen px-3 py-5 min-[375px]:px-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-7 min-[480px]:gap-8 sm:gap-10 lg:gap-12">
        {/* Hero */}
        {isLoading ? (
          <CategoriesHeroSkeleton />
        ) : (
          <CategoriesHero
            categories={categories}
            search={search}
            onSearchChange={setSearch}
          />
        )}

        {/* Featured Category */}
        {isLoading ? (
          <FeaturedCategorySkeleton />
        ) : (
          featuredCategory &&
          !search.trim() && <FeaturedCategory category={featuredCategory} />
        )}

        {/* Categories Grid */}
        {isLoading ? (
          <CategoriesGridSkeleton />
        ) : (
          <CategoriesGrid
            categories={displayedCategories}
            isLoading={isLoading}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </div>
    </main>
  );
};

export default React.memo(Categories);
