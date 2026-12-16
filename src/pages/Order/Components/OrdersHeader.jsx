import React from "react";
import { Link } from "react-router-dom";

// Icons
import { ShoppingBag, ArrowRight } from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

const OrdersHeader = ({ ordersCount = 0 }) => {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-border bg-bg-card p-3.5 shadow min-[400px]:gap-5 min-[400px]:p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5 md:p-6">
      {/* HEADER CONTENT */}
      <div className="min-w-0 space-y-1.5 sm:space-y-2">
        <div className="flex flex-wrap items-center gap-2 min-[400px]:gap-2.5">
          {/* ICON */}
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 min-[400px]:size-10 sm:size-11">
            <ShoppingBag
              className="size-[18px] text-primary min-[400px]:size-5 sm:size-[22px]"
              strokeWidth={2}
            />
          </div>

          {/* TITLE + ORDERS COUNT */}
          <div className="flex min-w-0 grow flex-wrap items-center justify-between sm:justify-start gap-3">
            <h1 className="text-lg font-bold tracking-tight text-text-primary min-[375px]:text-xl min-[400px]:text-[22px] sm:text-2xl md:text-[26px] lg:text-3xl">
              My Orders
            </h1>

            <div className="inline-flex min-w-0 shrink-0 items-center gap-0.5 rounded-md border border-border bg-bg-hover px-1.5 py-0.5 min-[400px]:gap-1 min-[375px]:px-2 min-[400px]:rounded-lg min-[400px]:py-1 sm:px-2.5 sm:py-1.5">
              <span className="text-[9px] font-bold tabular-nums text-primary min-[375px]:text-[10px] min-[400px]:text-xs sm:text-[13px]">
                {Number(ordersCount).toLocaleString()}
              </span>

              <span className="text-[8px] font-medium text-text-secondary min-[375px]:text-[9px] min-[400px]:text-[10px] sm:text-[11px]">
                {Number(ordersCount) === 1 ? "order" : "orders"}
              </span>
            </div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-[10px] leading-relaxed text-text-secondary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-[13px] md:text-sm">
          Track your orders, check their status, and keep everything organized
          in one place.
        </p>
      </div>

      {/* CONTINUE SHOPPING */}
      <Button
        component={Link}
        to="/shop"
        endIcon={
          <ArrowRight
            className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={2.2}
          />
        }
      >
        <span className="text-[11px] min-[375px]:text-xs min-[400px]:text-[13px] sm:text-sm">
          Continue Shopping
        </span>
      </Button>
    </section>
  );
};

export default React.memo(OrdersHeader);
