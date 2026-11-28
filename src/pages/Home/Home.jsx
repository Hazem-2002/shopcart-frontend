import React from "react";

// Components
import Hero from "./Components/Hero";
import FeaturedProducts from "./Components/FeaturedProducts/FeaturedProducts";
import FeaturedCategories from "./Components/FeaturedCategories/FeaturedCategories";
import WhyChooseUs from "./Components/WhyChooseUs/WhyChooseUs";
import Brands from "./Components/Brands/brands.jsx";

const Home = () => {
  return (
    <>
      <div className="flex w-full flex-col gap-16 lg:gap-20">
        <Hero />
        <FeaturedProducts />
        <FeaturedCategories />
        <WhyChooseUs />
        <Brands />
      </div>
    </>
  );
};

export default React.memo(Home);
