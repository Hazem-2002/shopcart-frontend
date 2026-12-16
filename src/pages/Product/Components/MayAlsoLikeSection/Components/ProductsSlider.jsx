import React from "react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";

// Components
import ProductCard from "../../../../../components/UI/ProductCard/productCard";

// Skeletons
import ProductCardSkeleton from "../../../../../components/UI/ProductCard/Skeletons/ProductCardSkeleton";

const ProductsSlider = ({
  setSwiper,
  setSwiperState,
  products,
  loading,
  limit,
}) => {
  const updateSwiperState = (swiper) => {
    setSwiperState({
      currentSlide: swiper.snapIndex,
      totalSlides: swiper.snapGrid.length,
      isBeginning: swiper.isBeginning,
      isEnd: swiper.isEnd,
    });
  };

  const sliderProducts = loading ? Array.from({ length: limit }) : products;

  return (
    <div className="overflow-hidden">
      <Swiper
        modules={[Navigation, A11y]}
        onSwiper={(swiper) => {
          setSwiper(swiper);
          updateSwiperState(swiper);
        }}
        onSlideChange={updateSwiperState}
        onReachEnd={updateSwiperState}
        onProgress={updateSwiperState}
        slidesPerView={1.2}
        spaceBetween={12}
        speed={600}
        grabCursor
        watchOverflow
        breakpoints={{
          360: {
            slidesPerView: products.length > 1 ? 1.2 : 1,
            spaceBetween: products.length > 1 ? 12 : 0,
          },
          400: {
            slidesPerView: products.length > 1 ? 1.4 : 1,
            spaceBetween: products.length > 1 ? 14 : 0,
          },
          480: {
            slidesPerView: 1.6,
            spaceBetween: 14,
          },
          576: {
            slidesPerView: 1.8,
            spaceBetween: 16,
          },
          640: {
            slidesPerView: 2.2,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2.5,
            spaceBetween: 18,
          },
          1024: {
            slidesPerView: 3.5,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 20,
          },
        }}
        className="!overflow-visible"
      >
        {loading
          ? sliderProducts.map((_, index) => (
              <SwiperSlide key={index} className="!h-auto py-2">
                <ProductCardSkeleton />
              </SwiperSlide>
            ))
          : products.map((product) => (
              <SwiperSlide key={product._id} className="!h-auto py-2">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  );
};

export default React.memo(ProductsSlider);
