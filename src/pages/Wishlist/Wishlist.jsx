import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

// Components
import WishlistHeader from "./Components/WishlistHeader";
import ProductCard from "../../components/UI/ProductCard/productCard";
import EmptyWishlist from "./Components/EmptyWishlist";
import Pagination from "../../components/UI/Pagination";

// Skeletons
import ProductCardSkeleton from "../../components/UI/ProductCard/Skeletons/ProductCardSkeleton";

// Actions
import { changeWishlistPage } from "../../features/wishlist/wishlistSlice";

// Framer Motion
import { motion } from "framer-motion";

// Animation Variants
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: index * 0.075,
      ease: "easeOut",
    },
  }),
};

const Wishlist = () => {
  const dispatch = useDispatch();

  const {
    displayWishlist,
    count,
    isLoading,
    totalPages,
    currentPage,
    nextPage,
    prevPage,
  } = useSelector((store) => store.wishlist);

  // Scroll to top when Page Changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // If Wishlist is Empty and Current Page is Greater than 1, Go Back to Previous Page
  useEffect(() => {
    if (displayWishlist.length === 0 && currentPage > 1) {
      dispatch(changeWishlistPage({ page: currentPage - 1 }));
    }
  }, [dispatch, displayWishlist, currentPage]);

  return (
    <main className="min-h-screen bg-background">
      <div className="section-container flex flex-col gap-5 py-6 sm:gap-6 sm:py-8">
        {/* Wishlist Header */}
        <WishlistHeader />

        {/* Wishlist Products */}
        {isLoading ? (
          <section className="grid min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <ProductCardSkeleton />
              </motion.div>
            ))}
          </section>
        ) : !count ? (
          <section className="flex min-h-80 items-center justify-center">
            <EmptyWishlist />
          </section>
        ) : (
          <div className="flex min-w-0 flex-col gap-6">
            {/* Products Grid */}
            <section className="grid min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {displayWishlist.map((product, index) => (
                <motion.div
                  key={product._id}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <ProductCard product={product} variant="wishlist" />
                </motion.div>
              ))}
            </section>

            {/* Pagination */}
            {nextPage || prevPage ? (
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(_, value) => {
                  if (currentPage === value) return;

                  dispatch(changeWishlistPage({ page: value }));

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                disabled={isLoading}
              />
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
};

export default React.memo(Wishlist);
