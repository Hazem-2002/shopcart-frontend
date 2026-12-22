import React from "react";
import { Link } from "react-router-dom";

// Icons
import { ArrowUpRight, Package } from "lucide-react";

// Components
import Rating from "../../../../../components/UI/Rating";

// Utils
import { formatPrice } from "../../../../../utils/formatPrice";

const NavbarSearchItem = ({ product, handleClose }) => {
  const {
    _id,
    name,
    price,
    priceAfterDiscount,
    productCover,
    productImages,
    variants,
    brand,
    category,
    ratingsAverage,
    ratingsQuantity,
    stock,
  } = product;

  const image =
    productCover?.image_url ||
    productImages?.[0]?.image_url ||
    variants?.find((variant) => variant.image?.image_url)?.image.image_url;

  const hasDiscount = priceAfterDiscount < price;
  const isOutOfStock = stock <= 0;

  return (
    <Link
      to={`/product/${_id}`}
      onClick={handleClose}
      className="group flex min-w-0 items-center gap-2.5 rounded-lg p-1.5 transition-colors duration-200 hover:bg-bg-hover min-[375px]:gap-3 min-[375px]:p-2 min-[400px]:gap-3.5 min-[400px]:p-2.5 sm:gap-4"
    >
      {/* Product Image */}
      <div className="relative flex size-[60px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white border border-border/70 dark:ring-2 dark:ring-offset-2 dark:ring-offset-bg-surface dark:ring-primary min-[375px]:size-[64px] min-[400px]:size-[68px] sm:size-[76px]">
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="size-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105 will-change-transform min-[400px]:p-2 sm:p-2.5"
          />
        ) : (
          <Package className="size-6 text-text-secondary/40" />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 hidden size-full bg-black/15 dark:block" />
      </div>

      {/* Product Information */}
      <div className="flex min-w-0 flex-1 flex-col gap-1 grow">
        {/* Brand, Category & Arrow */}
        <div className="flex min-w-0 items-center gap-1">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            {brand?.name && (
              <span className="truncate text-[9px] font-semibold uppercase tracking-wide text-primary min-[375px]:text-[10px] min-[400px]:text-[11px]">
                {brand.name}
              </span>
            )}

            {brand?.name && category?.name && (
              <span className="size-1 shrink-0 rounded-full bg-border" />
            )}

            {category?.name && (
              <span className="truncate text-[9px] text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px]">
                {category.name}
              </span>
            )}
          </div>

          <ArrowUpRight className="size-3 shrink-0 text-text-secondary/60 mt-0.5 mr-1.5 self-bottom transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary min-[400px]:size-4" />
        </div>

        {/* Product Name */}
        <h4 className="line-clamp-2 min-w-0 text-[11px] font-semibold leading-[1.4] text-text-primary transition-colors group-hover:text-primary min-[375px]:text-xs min-[400px]:text-[13px] sm:text-sm">
          {name}
        </h4>

        {/* Rating */}
        <Rating
          ratingsAverage={ratingsAverage}
          ratingsQuantity={ratingsQuantity}
          precision={0.1}
          readOnly
          size="small"
          showAverage
          showQuantity
          className="[&_.MuiRating-icon]:!text-[10px] min-[375px]:[&_.MuiRating-icon]:!text-[11px] min-[400px]:[&_.MuiRating-icon]:!text-xs sm:[&_.MuiRating-icon]:!text-base [&_.MuiRating-iconEmpty]:!text-border [&_.MuiRating-root]:!gap-0"
        />

        {/* Price & Stock */}
        <div className="flex min-w-0 items-center justify-between gap-1.5 pt-0.5">
          <div className="flex min-w-0 shrink-0 items-center gap-x-1.5 gap-y-0.5 min-[375px]:gap-x-2">
            <span className="text-[11px] font-bold tabular-nums text-text-primary min-[375px]:text-xs min-[400px]:text-sm">
              {formatPrice(priceAfterDiscount)}
            </span>

            {hasDiscount && (
              <span className="text-[9px] tabular-nums text-text-secondary line-through min-[400px]:text-[10px]">
                {formatPrice(price)}
              </span>
            )}
          </div>

          <span
            className={`
              inline-flex shrink-0 items-center gap-1 rounded-full 
              px-1.5 py-1 text-[8px] font-medium 
              min-[375px]:px-2 min-[375px]:text-[9px]
              min-[400px]:gap-1.5
              ${
                isOutOfStock
                  ? "bg-danger/8 text-danger"
                  : "bg-emerald-500/8 text-emerald-600 dark:text-emerald-400"
              }
            `}
          >
            <span
              className={`size-1 shrink-0 rounded-full ${
                isOutOfStock ? "bg-danger" : "bg-emerald-500"
              }`}
            />
            {isOutOfStock ? "Out of stock" : "In stock"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default React.memo(NavbarSearchItem);
