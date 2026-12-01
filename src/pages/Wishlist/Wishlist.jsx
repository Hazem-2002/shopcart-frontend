import React, { useEffect } from "react";
import { useSelector } from "react-redux";

// Components
import WishlistHeader from "./Components/WishlistHeader";
import ProductCard from "../../components/UI/ProductCard/productCard";
import ProductCardSkeleton from "../../components/UI/ProductCard/ProductCardSkeleton";
import EmptyWishlist from "./Components/EmptyWishlist";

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
  const { wishlist, isLoading } = useSelector((store) => store.wishlist);

  // Scroll to top when Page Changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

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
        ) : !wishlist.length ? (
          <section className="flex min-h-80 items-center justify-center">
            <EmptyWishlist />
          </section>
        ) : (
          <section className="grid min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {wishlist.map((product, index) => (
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
        )}
      </div>
    </main>
  );
};

export default React.memo(Wishlist);
