import React from "react";
import { Link } from "react-router-dom";

// Icons
import { ChevronRight } from "lucide-react";

const ProductBreadcrumb = ({ product }) => {
  const breadcrumbs = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: product.category?.name,
      href: `/categories/${product.category?.slug}`,
    },
    {
      label: product.subcategories?.[0]?.name,
      href: `/categories/${product.subcategories?.[0]?.slug}`,
    },
  ].filter((item) => item.label && item.href);

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex w-full min-w-0 items-center gap-1 overflow-hidden text-[10px] min-[375px]:gap-1.5 min-[400px]:text-[11px] sm:gap-2 sm:text-xs"
    >
      {breadcrumbs.map((item, index) => (
        <React.Fragment key={item.href}>
          {index > 0 && (
            <ChevronRight
              aria-hidden="true"
              className="size-2.5 shrink-0 text-text-secondary/50 min-[375px]:size-3 min-[400px]:size-3.5 sm:size-4"
              strokeWidth={2}
            />
          )}

          <Link
            to={item.href}
            title={item.label}
            className="min-w-0 truncate whitespace-nowrap font-medium text-text-secondary transition-colors duration-200 hover:text-primary"
          >
            {item.label}
          </Link>
        </React.Fragment>
      ))}

      <ChevronRight
        aria-hidden="true"
        className="size-2.5 shrink-0 text-text-secondary/50 min-[375px]:size-3 min-[400px]:size-3.5 sm:size-4"
        strokeWidth={2}
      />

      <span
        aria-current="page"
        title={product.name}
        className="min-w-0 flex-1 truncate whitespace-nowrap font-semibold text-text-primary"
      >
        {product.name}
      </span>
    </nav>
  );
};

export default React.memo(ProductBreadcrumb);
