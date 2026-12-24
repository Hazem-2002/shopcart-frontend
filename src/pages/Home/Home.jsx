import React, { useEffect } from "react";

// Components
import Hero from "./Components/Hero";
import FeaturedProducts from "./Components/FeaturedProducts/FeaturedProducts";
import FeaturedCategories from "./Components/FeaturedCategories/FeaturedCategories";
import WhyChooseUs from "./Components/WhyChooseUs/WhyChooseUs";
import Brands from "./Components/Brands/brands.jsx";

const Home = () => {
  // Scroll to top when Page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <div className="flex w-full flex-col gap-12 lg:gap-16">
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
