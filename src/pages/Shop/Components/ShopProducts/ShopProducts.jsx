import React from "react";
import { useSelector } from "react-redux";

// Components
import ProductCard from "../../../../components/UI/ProductCard/productCard";
import EmptyProducts from "../../../../components/UI/ProductCard/Components/EmptyProducts";

// Skeletons
import ProductCardSkeleton from "../../../../components/UI/ProductCard/Skeletons/ProductCardSkeleton";

// Framer Motion
import { motion } from "framer-motion";

// Responsive Grid Classes
const gridClasses = {
  4: "grid-cols-4",
  3: "grid-cols-3",
  2: "grid-cols-2",
  list: "grid-cols-1",
};

const ShopProducts = ({ gridView, isQueueLoading }) => {
  const { products, isLoading } = useSelector((store) => store.products);

  // Current Grid Classes
  const currentGridClass = gridClasses[gridView];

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

  return (
    <section className="flex min-w-0 flex-col gap-5">
      {/* Products Grid */}
      {isLoading || isQueueLoading ? (
        <div
          className={`
            grid ${currentGridClass}
            gap-3 sm:gap-4
          `}
        >
          {Array.from({ length: 12 }).map((_, index) => (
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
        </div>
      ) : !products.length ? (
        <div className="flex !min-h-80 items-center justify-center">
          <EmptyProducts />
        </div>
      ) : (
        <div
          className={`
            grid ${currentGridClass}
            gap-3 sm:gap-4
          `}
        >
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default React.memo(ShopProducts);
