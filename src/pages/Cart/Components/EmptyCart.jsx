import React from "react";
import { Link } from "react-router-dom";

// Framer Motion
import { motion } from "framer-motion";

// Components
import Button from "../../../components/UI/Button";

// Icons
import { ArrowRight, ShoppingBag, Sparkles, PackageSearch } from "lucide-react";

const EmptyCart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative flex min-h-[300px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-bg-card px-3 py-8 text-center min-[400px]:min-h-[320px] min-[400px]:px-4 sm:min-h-[360px] sm:rounded-2xl sm:px-6 sm:py-10 md:min-h-[380px] md:px-8 lg:min-h-[400px] will-change-transform"
    >
      {/* Illustration */}
      <div className="relative mb-4 min-[400px]:mb-5 sm:mb-6">
        <div className="flex size-14 items-center justify-center rounded-xl border border-primary/10 bg-primary/[0.06] shadow-sm shadow-primary/5 min-[400px]:size-16 min-[400px]:rounded-2xl sm:size-[72px] md:size-20">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 min-[400px]:size-12 min-[400px]:rounded-xl sm:size-14 md:size-16">
            <ShoppingBag
              className="size-6 text-primary min-[400px]:size-7 sm:size-8 md:size-9"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -5, 0], rotate: [0, 5, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-lg border border-border bg-bg-card text-primary shadow-sm min-[400px]:size-7 sm:-right-2.5 sm:-top-2.5 sm:size-8"
        >
          <Sparkles className="size-3 min-[400px]:size-3.5 sm:size-4" />
        </motion.div>

        <div className="absolute -bottom-1.5 -left-2 grid size-6 place-items-center rounded-lg border border-border bg-bg-card text-primary shadow-sm min-[400px]:size-7 sm:-bottom-2 sm:-left-2.5 sm:size-8">
          <PackageSearch className="size-3 min-[400px]:size-3.5 sm:size-4" />
        </div>
      </div>

      {/* Content */}
      <div className="relative w-full px-1">
        <span className="mb-1 inline-block text-[9px] font-bold uppercase tracking-[0.14em] text-primary min-[400px]:text-[10px] sm:mb-1.5 sm:text-xs sm:tracking-[0.16em]">
          Nothing here yet
        </span>

        <h2 className="text-base font-bold tracking-tight text-text-primary min-[400px]:text-lg sm:text-xl md:text-2xl">
          Your Cart is Empty
        </h2>

        <p className="mx-auto mt-2 text-[11px] leading-relaxed text-text-secondary min-[400px]:text-xs sm:text-sm sm:leading-6">
          Your shopping journey starts here. Discover amazing products and add
          your favorites to your cart!
        </p>
      </div>

      {/* Action */}
      <Button
        component={Link}
        to="/shop"
        className="!group !relative !mt-5 min-[400px]:!mt-6"
        endIcon={
          <ArrowRight className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:size-4" />
        }
      >
        <span className="truncate">Explore Products</span>
      </Button>

      {/* Footer */}
      <div className="relative mt-4 flex items-center justify-center gap-1 text-[9px] text-text-secondary min-[400px]:gap-1.5 min-[400px]:text-[10px] sm:mt-5 sm:text-xs">
        <ShoppingBag className="size-3 shrink-0 text-primary sm:size-3.5" />
        <span>Find something you'll love</span>
      </div>
    </motion.div>
  );
};

export default React.memo(EmptyCart);
