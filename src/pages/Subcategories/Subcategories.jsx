import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

// Components
import SubcategoriesHero from "./Components/SubcategoriesHero";
import SubcategoriesGrid from "./Components/SubcategoriesGrid";

// Skeletons
import SubcategoriesHeroSkeleton from "./Skeletons/SubcategoriesHeroSkeleton";
import SubcategoriesGridSkeleton from "./Skeletons/SubcategoriesGridSkeleton";

const Subcategories = () => {
  const { id } = useParams();

  const { subcategories = [], isLoading } = useSelector(
    (state) => state.subcategories,
  );

  const { categories = [] } = useSelector((state) => state.categories);

  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // Get Selected Category
  const selectedCategory = categories.find((category) => category._id === id);

  // Get Subcategories Belonging to Selected Category
  const categorySubcategories = useMemo(
    () =>
      subcategories.filter((subcategory) => subcategory.category?._id === id),
    [subcategories, id],
  );

  // Filter Subcategories
  const displayedSubcategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categorySubcategories;

    return categorySubcategories.filter((subcategory) =>
      subcategory.name.toLowerCase().includes(query),
    );
  }, [categorySubcategories, search]);

  return (
    <main className="container mx-auto min-h-screen px-3 py-5 min-[375px]:px-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-7 min-[480px]:gap-8 sm:gap-10 lg:gap-12">
        {/* Hero */}
        {isLoading ? (
          <SubcategoriesHeroSkeleton />
        ) : (
          <SubcategoriesHero
            subcategories={categorySubcategories}
            categoryName={selectedCategory?.name}
            search={search}
            onSearchChange={setSearch}
          />
        )}

        {/* Subcategories Grid */}
        {isLoading ? (
          <SubcategoriesGridSkeleton />
        ) : (
          <SubcategoriesGrid
            subcategories={displayedSubcategories}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </div>
    </main>
  );
};

export default React.memo(Subcategories);
