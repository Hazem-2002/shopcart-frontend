import React from "react";
import { useState, useMemo } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import { useMediaQuery } from "@mui/material";

const ProductSwpier = ({
  product,
  mainSwiper,
  setMainSwiper,
  uniqueImages,
  setInitialVariant,
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const hasVariants = useMemo(
    () => product?.variants?.length > 1,
    [product.variants],
  );

  const mainSlideChangeHandler = (swiper) => {
    if (!hasVariants || (hasVariants && product.stock <= 0)) {
      if (!mainSwiper || mainSwiper.destroyed) return;

      mainSwiper.slideToLoop(mainSwiper.realIndex ?? 0);
      return;
    }

    const currentVariant = uniqueImages[swiper.realIndex]?.variant;

    if (currentVariant && currentVariant.quantity <= 0) {
      const isMovingBackward = swiper.previousIndex > swiper.realIndex;

      let targetIndex;

      if (isMovingBackward) {
        targetIndex =
          swiper.realIndex === 0 ? swiper.realIndex + 1 : swiper.realIndex - 1;
      } else {
        targetIndex =
          swiper.realIndex === uniqueImages.length - 1
            ? swiper.realIndex - 1
            : swiper.realIndex + 1;
      }

      swiper.slideToLoop(targetIndex);
      return;
    }

    if (currentVariant) {
      setInitialVariant({
        color: currentVariant.color?.color || "",
        size: currentVariant.size || "",
      });
    }
  };

  const thumbSlideClickHandler = (variant) => {
    if ((hasVariants && !variant) || variant.quantity <= 0) {
      if (product.stock > 0) {
        mainSwiper.slideToLoop(mainSwiper.previousIndex);
      } else {
        mainSwiper.slideToLoop(mainSwiper.currentIndex);
      }
      return;
    }
    setInitialVariant({
      color: variant.color?.color || "",
      size: variant.size || "",
    });
  };

  const isAbove420 = useMediaQuery("(min-width: 420px)");

  const showImages = Math.min(uniqueImages.length, isAbove420 ? 4 : 3);

  return (
    <div className="grid grid-rows-[1fr_auto] grid-cols-1 h-full max-h-[320px] sm:max-h-[380px] lg:h-[inherit] lg:max-h-[550px] gap-4 overflow-hidden">
      {/* Main Image */}
      <Swiper
        modules={[Navigation, Thumbs, Autoplay, EffectFade]}
        onSwiper={setMainSwiper}
        onSlideChange={mainSlideChangeHandler}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={500}
        navigation
        autoplay={
          !hasVariants
            ? {
                delay: 3000,
                disableOnInteraction: false,
              }
            : false
        }
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          autoScrollOffset: 1,
        }}
        slidesPerView={1}
        spaceBetween={0}
        loop={hasVariants ? false : true}
        className="!h-full !w-full rounded-2xl"
      >
        {uniqueImages.map(({ image, variant }, index) => (
          <SwiperSlide
            key={`${image}-${index}`}
            className="flex items-center justify-center p-0.5 shrink-0"
          >
            <div className="flex items-center justify-center size-full rounded-xl bg-white border border-border shadow bg-bg-surface p-3 min-[400px]:rounded-2xl">
              <img
                src={image}
                alt={`${product.name} ${variant?.color?.color || ""}`}
                className="size-full bg-white object-contain py-4"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        slidesPerView="auto"
        spaceBetween={15}
        freeMode
        className="!w-full !h-full !overflow-hidden"
      >
        {uniqueImages.map(({ image, variant }, index) => (
          <SwiperSlide
            key={`${image}-${index}`}
            onClick={() => thumbSlideClickHandler(variant)}
            style={{
              width: `calc((100% - ${15 * (showImages - 1)}px) / ${showImages})`,
            }}
            className={`!h-18 sm:!h-20 md:!h-22 lg:!h-25 shrink-0 p-1.5 ${variant?.quantity > 0 || !variant ? "cursor-pointer" : "cursor-not-allowed"}  overflow-hidden transition ${variant?.quantity <= 0 || product.stock <= 0 ? "" : "[&.swiper-slide-thumb-active_.image-container]:border-primary [&.swiper-slide-thumb-active_.overlay]:!hidden"}`}
          >
            <div className="relative image-container size-full p-0.5 bg-white rounded-xl border border-border shadow bg-bg-surface min-[400px]:rounded-2xl overflow-hidden">
              <img
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                className="size-full object-contain py-1"
              />

              {/* Overlay */}
              <div className="overlay absolute inset-0 z-10 bg-black/3 dark:bg-black/55 transition duration-300" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default React.memo(ProductSwpier);
