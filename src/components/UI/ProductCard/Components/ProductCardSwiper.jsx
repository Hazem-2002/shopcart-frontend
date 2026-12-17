import React, { useMemo } from "react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const ProductCardSwiper = ({ product, swiperRef }) => {
  const images = useMemo(
    () => [
      ...new Set(
        [
          product.productCover?.image_url,
          ...(product.productImages || []).map((image) => image.image_url),
        ].filter(Boolean),
      ),
    ],
    [product.productCover?.image_url, product.productImages],
  );

  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={0}
      modules={[Navigation, Pagination, EffectFade, Autoplay]}
      effect="fade"
      fadeEffect={{
        crossFade: true,
      }}
      speed={500}
      loop={images.length > 1}
      autoplay={{
        delay: 1800,
        disableOnInteraction: false,
      }}
      navigation={images.length > 1}
      pagination={{
        clickable: true,
      }}
      allowTouchMove
      grabCursor={false}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        swiper.autoplay.stop();
      }}
      className="
          product-swiper !w-full rounded-b-full overflow-hidden border-b border-border

          [&_.swiper-button-prev]:!invisible
          [&_.swiper-button-next]:!invisible
          [&_.swiper-pagination-bullet]:!invisible

          [&:hover_.swiper-button-prev]:!visible
          [&:hover_.swiper-button-next]:!visible
          [&:hover_.swiper-pagination-bullet]:!visible
        "
    >
      {images.map((image, index) => (
        <SwiperSlide
          key={`${image}-${index}`}
          className="relative z-0 !flex !h-52 !w-full items-center justify-center bg-white p-4 min-[400px]:!h-56 sm:!h-60 sm:p-5 md:!h-64 md:p-6"
        >
          <img
            src={image}
            alt={`${product.name} ${index + 1}`}
            loading="lazy"
            className="size-full object-contain transition-transform duration-350 ease-out group-hover:scale-110"
          />

          <div className="pointer-events-none absolute inset-0 z-10 hidden bg-black/15 dark:block" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default React.memo(ProductCardSwiper);
