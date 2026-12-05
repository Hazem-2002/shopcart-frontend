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
      className="
        relative flex min-h-[340px] w-full flex-col items-center justify-center
        overflow-hidden rounded-xl border border-border bg-bg-card
        px-3 py-8 text-center
        min-[360px]:min-h-[360px] min-[360px]:px-4 min-[360px]:py-9
        min-[400px]:min-h-[380px]
        sm:min-h-[420px] sm:rounded-2xl sm:px-6 sm:py-10
        md:min-h-[440px] md:px-8
        lg:min-h-[460px]
        xl:min-h-[480px]
      "
    >
      {/* Illustration */}
      <div className="relative mb-5 min-[375px]:mb-6 sm:mb-7">
        <div
          className="
          flex size-[88px] items-center justify-center
          rounded-[1.5rem] border border-primary/10
          bg-primary/[0.06] shadow-sm shadow-primary/5
          min-[375px]:size-24 min-[400px]:size-28
          sm:size-32 sm:rounded-[2rem]
        "
        >
          <div
            className="
            flex size-16 items-center justify-center
            rounded-2xl bg-primary/10
            min-[375px]:size-[72px]
            min-[400px]:size-20
            sm:size-24 sm:rounded-[1.5rem]
          "
          >
            <ShoppingBag
              className="
                size-9 text-primary
                min-[375px]:size-10
                min-[400px]:size-11
                sm:size-12
              "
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
          className="
            absolute -right-2.5 -top-2.5
            flex size-7 items-center justify-center
            rounded-lg border border-border bg-bg-card
            text-primary shadow-sm
            min-[375px]:size-8
            sm:-right-3 sm:-top-3 sm:size-9 sm:rounded-xl
          "
        >
          <Sparkles className="size-3.5 min-[375px]:size-4 sm:size-[17px]" />
        </motion.div>

        <div
          className="
          absolute -bottom-1.5 -left-2.5
          grid size-7 place-items-center
          rounded-lg border border-border bg-bg-card
          text-primary shadow-sm
          min-[375px]:size-8
          sm:-bottom-2 sm:-left-3 sm:size-9 sm:rounded-xl
        "
        >
          <PackageSearch className="size-3.5 min-[375px]:size-4 sm:size-[17px]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative w-full px-1">
        <span
          className="
          mb-1.5 inline-block
          text-[9px] font-bold uppercase tracking-[0.14em]
          text-primary
          min-[375px]:text-[10px]
          sm:mb-2 sm:text-xs sm:tracking-[0.16em]
        "
        >
          Nothing here yet
        </span>

        <h2
          className="
          text-base font-bold leading-6 tracking-tight text-text-primary
          min-[360px]:text-lg
          min-[400px]:text-xl
          sm:text-2xl sm:leading-8
          md:text-[26px]
        "
        >
          Your Cart is Empty
        </h2>

        <p
          className="
          mx-auto mt-1.5
          text-[10px] leading-[17px] text-text-secondary
          min-[375px]:text-[11px]
          min-[400px]:text-xs min-[400px]:leading-5
          sm:mt-3 sm:text-sm sm:leading-6
        "
        >
          Your shopping journey starts here. Discover amazing products and add
          your favorites to your cart!
        </p>
      </div>

      {/* Action */}
      <Button
        component={Link}
        to="/shop"
        className="!group !relative !mt-5 min-[375px]:!mt-6 sm:!mt-7"
        endIcon={
          <ArrowRight className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 min-[375px]:size-4" />
        }
      >
        <span className="truncate">Explore Products</span>
      </Button>

      {/* Footer */}
      <div
        className="
        relative mt-4 flex items-center justify-center gap-1
        text-[9px] text-text-secondary
        min-[375px]:mt-5 min-[375px]:gap-1.5 min-[375px]:text-[10px]
        sm:text-xs
      "
      >
        <ShoppingBag className="size-3 shrink-0 text-primary sm:size-3.5" />
        <span>Find something you'll love</span>
      </div>
    </motion.div>
  );
};

export default React.memo(EmptyCart);
