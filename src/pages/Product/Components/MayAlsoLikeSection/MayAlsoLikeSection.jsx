import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

// Components
import MayAlsoLikeHeader from "./Components/MayAlsoLikeHeader.jsx";
import ProductsSlider from "./Components/ProductsSlider.jsx";
import SliderFooter from "./Components/SliderFooter.jsx";

// Skeletons
import MayAlsoLikeHeaderSkeleton from "./Skeletons/MayAlsoLikeHeaderSkeleton.jsx";
import SliderFooterSkeleton from "./Skeletons/SliderFooterSkeleton.jsx";

// thunks
import { fetchRelatedProducts } from "../../../../features/products/thunks/fetchRelatedProducts.js";

const MayAlsoLikeSection = ({ product }) => {
  const dispatch = useDispatch();
  const [swiper, setSwiper] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [swiperState, setSwiperState] = useState({
    currentSlide: 1,
    totalSlides: 1,
    isBeginning: true,
    isEnd: false,
  });

  const limit = 9;

  useEffect(() => {
    if (!loading) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?._id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSwiperState({
      currentSlide: 1,
      totalSlides: 1,
      isBeginning: true,
      isEnd: false,
    });

    swiper?.slideTo(0);
  }, [product?._id, swiper]);

  useEffect(() => {
    if (!product || !product._id) return;

    const fetchRelatedProductsData = async () => {
      try {
        const productId = product._id;
        const relatedProducts = await dispatch(
          fetchRelatedProducts({ productId, limit }),
        ).unwrap();

        setRelatedProducts(relatedProducts.data.relatedProducts || []);
      } catch (error) {
        console.error(error.message || "Failed to fetch related products.");
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedProductsData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, product?._id]);

  return (
    <section className="scroll-mt-24 border-t border-border/70 pt-7 sm:pt-9">
      {loading ? (
        <MayAlsoLikeHeaderSkeleton />
      ) : (
        <MayAlsoLikeHeader swiper={swiper} swiperState={swiperState} />
      )}

      <ProductsSlider
        setSwiper={setSwiper}
        setSwiperState={setSwiperState}
        products={relatedProducts}
        loading={loading}
        limit={limit}
      />

      {loading ? (
        <SliderFooterSkeleton />
      ) : (
        <SliderFooter
          swiper={swiper}
          swiperState={swiperState}
          products={relatedProducts}
        />
      )}
    </section>
  );
};

export default React.memo(MayAlsoLikeSection);
