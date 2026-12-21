import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

// Components
import CartHeader from "./Components/CartHeader";
import CartItemCard from "./Components/CartItemCard/CartItemCard";
import CartItemSkeleton from "./Components/CartItemCard/CartItemSkeleton";
import DeliveryAddress from "./Components/DeliveryAddress/DeliveryAddress";
import OrderSummary from "./Components/OrderSummary/OrderSummary";
import EmptyCart from "./Components/EmptyCart";

// Skeletons
import AddressSkeleton from "./Components/DeliveryAddress/DeliveryAddressSkeleton";
import OrderSummarySkeleton from "./Components/OrderSummary/OrderSummarySkeleton";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

const Cart = () => {
  const { cart, isLoading, count } = useSelector((state) => state.cart);

  // Scroll to top when Page Changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const cartItems = cart?.cartItems ?? [];

  const renderedItems = cartItems.flatMap((item) =>
    item.variants?.length > 0
      ? item.variants.map((variant) => ({
          key: variant.variantId || variant._id,
          product: item.product,
          quantity: variant.quantity,
          variant,
        }))
      : [
          {
            key: item._id,
            product: item.product,
            quantity: item.quantity,
            variant: null,
          },
        ],
  );

  const isCartEmpty = !isLoading && renderedItems.length === 0;
  const hasCartItems = !isLoading && renderedItems.length > 0;

  return (
    <section className="section-container mb-6 py-6 min-[400px]:py-8 sm:mb-8 sm:py-10">
      <CartHeader count={count} />

      <div
        className={`mt-5 grid grid-cols-1 items-start gap-6 sm:mt-6 lg:gap-8 ${
          hasCartItems || isLoading
            ? "lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]"
            : ""
        }`}
      >
        {/* Cart Items */}
        {isCartEmpty ? (
          <EmptyCart />
        ) : (
          <motion.div
            className="min-w-0 space-y-3 sm:space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {isLoading
                ? Array.from({ length: 3 }).map((_, index) => (
                    <motion.div
                      key={`skeleton-${index}`}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <CartItemSkeleton />
                    </motion.div>
                  ))
                : renderedItems.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <CartItemCard
                        product={item.product}
                        quantity={item.quantity}
                        variant={item.variant}
                      />
                    </motion.div>
                  ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Order Summary */}
        {isLoading ? (
          <aside className="min-w-0 space-y-4 lg:sticky lg:top-24">
            <AddressSkeleton />
            <OrderSummarySkeleton />
          </aside>
        ) : (
          hasCartItems && (
            <aside className="min-w-0 space-y-4 lg:sticky lg:top-24">
              <DeliveryAddress
                address={null}
                onChangeAddress={() => {}}
                onAddAddress={() => {}}
              />

              {/* <OrderSummary /> */}
              <OrderSummary cart={cart} />
            </aside>
          )
        )}
      </div>
    </section>
  );
};

export default React.memo(Cart);
