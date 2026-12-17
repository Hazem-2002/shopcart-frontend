import React, { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

// Components
import ProductHeader from "./Components/ProductHeader";
import ProductBreadcrumb from "./Components/ProductBreadcrumb";
import ProductSwiper from "./Components/ProductSwiper";
import ProductInformation from "./Components/ProductInformation";
import ProductDescription from "./Components/ProductDescription";
import ProductSpecifications from "./Components/ProductSpecifications";
import ProductReviews from "./Components/ProductReviews/ProductReviews";
import MayAlsoLikeSection from "./Components/MayAlsoLikeSection/MayAlsoLikeSection";

// Skeletons
import ProductBreadcrumbSkeleton from "./Skeletons/ProductBreadcrumbSkeleton";
import ProductHeaderSkeleton from "./Skeletons/ProductHeaderSkeleton";
import ProductSwiperSkeleton from "./Skeletons/ProductSwiperSkeleton";
import ProductInformationSkeleton from "./Skeletons/ProductInformationSkeleton";
import ProductDescriptionSkeleton from "./Skeletons/ProductDescriptionSkeleton";
import ProductSpecificationsSkeleton from "./Skeletons/ProductSpecificationsSkeleton";

// Thunks
import { fetchProductReviews } from "../../features/products/thunks/fetchProductReviews";
import { fetchProduct } from "../../features/products/thunks/fetchProduct";

// MediaQuery
import { useMediaQuery } from "@mui/material";

const Product = () => {
  const dispatch = useDispatch();
  const [mainSwiper, setMainSwiper] = useState(null);
  const { products } = useSelector((store) => store.products);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();

  const product = useMemo(
    () => products.find((item) => item._id === id),
    [products, id],
  );

  const uniqueImages = useMemo(
    () => [
      ...new Map(
        (product?.productImages || [])
          .filter((item) => item.image_url)
          .map((item) => {
            const variant =
              product?.variants?.find(
                (variant) => variant.image?.image_url === item.image_url,
              ) || null;

            return [
              item.image_url,
              {
                image: item.image_url,
                variant,
              },
            ];
          }),
      ).values(),
    ],
    [product?.productImages, product?.variants],
  );

  // Get the available variant with the highest quantity
  const availableVariant = useMemo(
    () =>
      product?.variants?.reduce((best, variant) => {
        if (variant.quantity <= 0) return best;

        return !best || variant.quantity > best.quantity ? variant : best;
      }, null),
    [product?.variants],
  );

  const [initialVariant, setInitialVariant] = useState({
    color: availableVariant?.color?.color || "",
    size: availableVariant?.size || "",
  });

  // Scroll to top when Page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  // Fetch Product if not already in the store
  useEffect(() => {
    if (!id) return;

    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const fetchProductData = async () => {
      try {
        await dispatch(fetchProduct(id)).unwrap();
      } catch (error) {
        console.error("Error fetching product data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductData();
  }, [dispatch, product, id]);

  // Update Swiper when availableVariant changes
  useEffect(() => {
    if (!availableVariant || !mainSwiper || isLoading) return;

    const imageIndex = uniqueImages.findIndex(
      (item) => item.variant?._id === availableVariant._id,
    );

    if (imageIndex !== -1) {
      mainSwiper.slideToLoop(imageIndex);
    }
  }, [availableVariant, mainSwiper, uniqueImages, isLoading]);

  // Set initial variant when availableVariant changes
  useEffect(() => {
    if (!availableVariant) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInitialVariant({
      color: availableVariant.color?.color || "",
      size: availableVariant.size || "",
    });
  }, [availableVariant]);

  // Fetch Product Reviews
  useEffect(() => {
    if (!product?._id) return;

    const fetchReviews = async () => {
      try {
        await dispatch(
          fetchProductReviews({
            productId: product._id,
            page: 1,
            limit: 3,
            sort: "-createdAt",
          }),
        );
      } catch (error) {
        console.error("Error fetching product reviews:", error);
      }
    };

    fetchReviews();
  }, [dispatch, product?._id]);

  const isLg = useMediaQuery("(min-width: 1024px)");

  return (
    <main className="section-container min-h-screen bg-bg-main">
      <div className="mx-auto flex w-full flex-col gap-12 sm:gap-16 lg:gap-20">
        {/* MAIN PRODUCT SECTION */}
        <section className="grid min-w-0 grid-cols-1 items-start gap-5 min-[400px]:gap-6 sm:gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-6 xl:gap-8">
          {/* LEFT - GALLERY */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4 lg:sticky lg:top-26 lg:self-start">
            {/* BREADCRUMB */}
            {isLoading ? (
              <ProductBreadcrumbSkeleton />
            ) : (
              product && <ProductBreadcrumb product={product} />
            )}

            {/* GALLERY */}
            <div className="min-w-0 w-full lg:h-[70vh] max-lg:hidden">
              {isLoading ? (
                <ProductSwiperSkeleton />
              ) : (
                product &&
                isLg && (
                  <ProductSwiper
                    product={product}
                    mainSwiper={mainSwiper}
                    uniqueImages={uniqueImages}
                    setMainSwiper={setMainSwiper}
                    setInitialVariant={setInitialVariant}
                  />
                )
              )}
            </div>
          </div>

          {/* RIGHT - PRODUCT INFORMATION */}
          <div className="flex min-w-0 flex-col lg:hidden">
            {/* PRODUCT HEADER */}
            <div className="min-w-0 p-3 rounded-xl border border-border bg-bg-surface shadow min-[400px]:p-3.5 sm:p-4 !pb-0">
              {isLoading ? (
                <ProductHeaderSkeleton />
              ) : (
                product && <ProductHeader product={product} />
              )}
            </div>

            {/* PRODUCT SWIPER */}
            <div className="min-w-0 w-full my-5">
              {isLoading ? (
                <ProductSwiperSkeleton />
              ) : (
                product &&
                !isLg && (
                  <ProductSwiper
                    product={product}
                    mainSwiper={mainSwiper}
                    uniqueImages={uniqueImages}
                    setMainSwiper={setMainSwiper}
                    setInitialVariant={setInitialVariant}
                  />
                )
              )}
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="min-w-0 p-3 rounded-xl border border-border bg-bg-surface shadow min-[400px]:p-3.5 sm:p-4">
              {isLoading ? (
                <ProductInformationSkeleton />
              ) : (
                product && (
                  <ProductInformation
                    product={product}
                    mainSwiper={mainSwiper}
                    uniqueImages={uniqueImages}
                    initialVariant={initialVariant}
                    setInitialVariant={setInitialVariant}
                  />
                )
              )}
            </div>
          </div>

          {/* DESKTOP - PRODUCT INFORMATION */}
          <div className="flex min-w-0 flex-col rounded-xl border border-border shadow bg-bg-surface p-3 min-[400px]:rounded-2xl min-[400px]:p-3.5 sm:p-4 lg:p-4 max-lg:hidden xl:p-5">
            {isLoading ? (
              <>
                <ProductHeaderSkeleton />
                <ProductInformationSkeleton />
              </>
            ) : (
              product && (
                <>
                  <ProductHeader product={product} />

                  <ProductInformation
                    product={product}
                    mainSwiper={mainSwiper}
                    uniqueImages={uniqueImages}
                    initialVariant={initialVariant}
                    setInitialVariant={setInitialVariant}
                  />
                </>
              )
            )}
          </div>
        </section>

        {/* LOWER PRODUCT SECTIONS */}
        <div className="flex min-w-0 flex-col gap-10 sm:gap-14 lg:gap-16">
          {/* DESCRIPTION */}
          {isLoading ? (
            <ProductDescriptionSkeleton />
          ) : (
            product && <ProductDescription product={product} />
          )}

          {/* SPECIFICATIONS */}
          {isLoading ? (
            <ProductSpecificationsSkeleton />
          ) : (
            product && <ProductSpecifications product={product} />
          )}

          {/* REVIEWS */}
          <ProductReviews product={product} />

          {/* RELATED PRODUCTS */}
          <MayAlsoLikeSection product={product} />
        </div>
      </div>
    </main>
  );
};

export default React.memo(Product);
