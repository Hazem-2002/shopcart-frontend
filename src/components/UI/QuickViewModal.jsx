import React, { useState, useMemo, useEffect } from "react";
import { useDispatch } from "react-redux";

// Icons
import { X, Truck, ShieldCheck, RefreshCw } from "lucide-react";

// Components
import { Dialog, IconButton } from "@mui/material";
import ProductHeader from "./ProductHeader";
import ProductSwiper from "./ProductSwpier";
import ProductInformation from "./ProductInformation";

// Thunks
import { fetchProductReviews } from "../../features/products/thunks/fetchProductReviews";

// MediaQuery
import { useMediaQuery } from "@mui/material";

const benefits = [
  {
    icon: Truck,
    label: "Fast Delivery",
  },
  {
    icon: ShieldCheck,
    label: "Secure Payment",
  },
  {
    icon: RefreshCw,
    label: "Easy Returns",
  },
];

const QuickViewModal = ({ open, onClose, product }) => {
  const dispatch = useDispatch();
  const [mainSwiper, setMainSwiper] = useState(null);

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
  }, []);

  // Update Swiper when availableVariant changes
  useEffect(() => {
    if (!availableVariant || !mainSwiper) return;

    const imageIndex = uniqueImages.findIndex(
      (item) => item.variant?._id === availableVariant._id,
    );

    if (imageIndex !== -1) {
      mainSwiper.slideToLoop(imageIndex);
    }
  }, [availableVariant, mainSwiper, uniqueImages]);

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

  if (!uniqueImages.length) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      slotProps={{
        paper: {
          className:
            "!m-0 relative !max-w-none !shadow-none !bg-bg-card !w-[95vw] md:!w-[80vw] !h-[88vh] !border-[1.5px] !border-bg-main !rounded-lg !overflow-hidden !p-0",
        },
        backdrop: { className: "!bg-black/15" },
      }}
    >
      <section className="grid min-w-0 min-h-0 h-full grid-cols-1 items-stretch gap-5 p-2 sm:p-4 !pr-0 min-[400px]:gap-6 sm:gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-6 xl:gap-8">
        {/* CLOSE BUTTON */}
        <IconButton
          onClick={onClose}
          aria-label="Close dialog"
          size="small"
          className="!absolute !top-4 !right-4 !z-50 !bg-bg-main !text-text-secondary hover:!bg-bg-main/80 hover:!text-text-secondary/70"
        >
          <X size={18} strokeWidth={2} />
        </IconButton>

        {/* LEFT - GALLERY */}
        <div className="flex min-w-0 min-h-0 flex-col self-center gap-3 sm:gap-4 max-lg:hidden">
          {/* DESKTOP GALLERY */}
          <div className="hidden min-w-0 min-h-0 w-full lg:block lg:h-[70vh]">
            {product && isLg && (
              <ProductSwiper
                product={product}
                mainSwiper={mainSwiper}
                uniqueImages={uniqueImages}
                setMainSwiper={setMainSwiper}
                setInitialVariant={setInitialVariant}
              />
            )}
          </div>
        </div>

        {/* RIGHT - PRODUCT INFORMATION */}
        <div className="flex min-w-0 min-h-0 flex-col lg:hidden">
          {/* PRODUCT HEADER */}
          <div className="min-w-0 shrink-0 p-3 min-[400px]:p-3.5 sm:p-4 !py-0">
            {product && <ProductHeader product={product} />}
          </div>

          <div className="overflow-y-auto overscroll-contain pr-1.5">
            {/* PRODUCT SWIPER */}
            <div className="min-w-0 w-full shrink-0">
              {product && !isLg && (
                <ProductSwiper
                  product={product}
                  mainSwiper={mainSwiper}
                  uniqueImages={uniqueImages}
                  setMainSwiper={setMainSwiper}
                  setInitialVariant={setInitialVariant}
                />
              )}
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="min-w-0 min-h-0 flex-1 p-3 min-[400px]:px-3.5 py-5 sm:px-4 !pb-0">
              {product && (
                <div>
                  <div className="h-2 w-full border-t border-border mt-1 mb-3" />

                  <ProductInformation
                    product={product}
                    mainSwiper={mainSwiper}
                    uniqueImages={uniqueImages}
                    initialVariant={initialVariant}
                    setInitialVariant={setInitialVariant}
                  />

                  {/* SHOPPING BENEFITS */}
                  <div className="mt-3 mb-1 border-t border-border pt-3 sm:mt-4 sm:pt-4">
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-2 sm:gap-x-7">
                      {benefits.map(({ icon: Icon, label }) => (
                        <div
                          key={label}
                          className="flex items-center gap-1.5 text-[10px] font-medium text-text-secondary min-[400px]:text-[11px] sm:gap-2 sm:text-xs"
                        >
                          <Icon
                            size={14}
                            strokeWidth={1.8}
                            className="shrink-0 text-text-secondary sm:size-4"
                          />

                          <span className="whitespace-nowrap">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DESKTOP - PRODUCT INFORMATION */}
        <div className="hidden min-w-0 min-h-0 flex-col lg:flex">
          {product && (
            <>
              <div className="shrink-0 lg:pr-5.5">
                <ProductHeader product={product} />
              </div>

              <div className="min-w-0 min-h-0 flex-1 overflow-y-auto overscroll-contain lg:pr-3 xl:pr-4">
                <ProductInformation
                  product={product}
                  mainSwiper={mainSwiper}
                  uniqueImages={uniqueImages}
                  initialVariant={initialVariant}
                  setInitialVariant={setInitialVariant}
                />

                {/* SHOPPING BENEFITS */}
                <div className="mt-3 mb-1 border-t border-border pt-3 sm:mt-4 sm:pt-4">
                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-2 sm:gap-x-7">
                    {benefits.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-1.5 text-[10px] font-medium text-text-secondary min-[400px]:text-[11px] sm:gap-2 sm:text-xs"
                      >
                        <Icon
                          size={14}
                          strokeWidth={1.8}
                          className="shrink-0 text-text-secondary sm:size-4"
                        />

                        <span className="whitespace-nowrap">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </Dialog>
  );
};

export default React.memo(QuickViewModal);
