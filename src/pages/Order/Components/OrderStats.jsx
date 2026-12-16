import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import {
  ShoppingBag,
  Clock3,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
} from "lucide-react";

// Skeleton
import OrderStatsSkeleton from "../Skeletons/OrderStatsSkeleton";

// Utils
import { queueOrderRequest } from "../../../features/order/utils/orderQueue";

// Thunks
import { fetchOrdersStats } from "../../../features/order/thunks/fetchOrdersStats";

const OrderStats = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const { ordersStats } = useSelector((store) => store.orders);

  // Fetch order stats on component mount
  useEffect(() => {
    const fetchOrdersStatsData = async () => {
      try {
        await queueOrderRequest(() => dispatch(fetchOrdersStats()).unwrap());
      } catch (error) {
        console.error("Error fetching order stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrdersStatsData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = [
    {
      label: "Total Orders",
      value: ordersStats?.totalOrders ?? 0,
      icon: ShoppingBag,
      description: "All your purchases",
      color: "text-primary",
      bg: "bg-primary/10",
      hoverBg: "group-hover:bg-primary",
    },
    {
      label: "Pending",
      value: ordersStats?.statusCounts?.pending ?? 0,
      icon: Clock3,
      description: "Waiting for confirmation",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      hoverBg: "group-hover:bg-amber-500",
    },
    {
      label: "Processing",
      value: ordersStats?.statusCounts?.processing ?? 0,
      icon: Package,
      description: "Currently being prepared",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      hoverBg: "group-hover:bg-blue-500",
    },
    {
      label: "Shipped",
      value: ordersStats?.statusCounts?.shipped ?? 0,
      icon: Truck,
      description: "On their way to you",
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
      hoverBg: "group-hover:bg-cyan-500",
    },
    {
      label: "Delivered",
      value: ordersStats?.statusCounts?.delivered ?? 0,
      icon: CheckCircle2,
      description: "Successfully delivered",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      hoverBg: "group-hover:bg-emerald-500",
    },
    {
      label: "Cancelled",
      value: ordersStats?.statusCounts?.cancelled ?? 0,
      icon: XCircle,
      description: "Cancelled orders",
      color: "text-red-500",
      bg: "bg-red-500/10",
      hoverBg: "group-hover:bg-red-500",
    },
  ];

  if (isLoading) {
    return <OrderStatsSkeleton />;
  }

  return (
    <section className="grid min-w-0 grid-cols-2 gap-2 min-[375px]:gap-2.5 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
      {stats.map(
        ({ label, value, icon: Icon, description, color, bg, hoverBg }) => (
          <div
            key={label}
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-bg-card p-2.5 shadow transition-all duration-300 hover:border-primary/40 hover:shadow-sm min-[375px]:rounded-xl min-[375px]:p-3 min-[400px]:p-3.5 sm:rounded-2xl sm:p-4"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between gap-1.5 sm:gap-2">
              <span className="min-w-0 truncate text-[10px] font-semibold tracking-tight text-text-secondary transition-colors duration-300 group-hover:text-text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-[13px]">
                {label}
              </span>

              {/* ICON */}
              <div
                className={`relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg transition-all duration-300 group-hover:rounded-lg min-[375px]:size-8 min-[400px]:size-9 sm:size-10 sm:rounded-xl ${color} ${bg} ${hoverBg}`}
              >
                <Icon
                  className="size-3.5 transition-all duration-300 group-hover:text-white min-[375px]:size-4 min-[400px]:size-[17px] sm:size-[19px]"
                  strokeWidth={2}
                />
              </div>
            </div>

            {/* VALUE */}
            <div className="mt-3 min-[400px]:mt-3.5 sm:mt-4">
              <p className="truncate text-xl font-bold leading-none tracking-tight tabular-nums text-text-primary transition-colors duration-300 group-hover:text-primary min-[375px]:text-[22px] min-[400px]:text-2xl sm:text-[26px] xl:text-[28px]">
                {Number(value).toLocaleString()}
              </p>

              {/* DESCRIPTION */}
              <p className="mt-1.5 truncate text-[8px] font-medium leading-relaxed text-text-secondary min-[375px]:text-[9px] min-[400px]:text-[10px] sm:mt-2 sm:text-[10.5px]">
                {description}
              </p>
            </div>

            {/* BOTTOM ACCENT */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-450 group-hover:w-full" />

            {/* HOVER INDICATOR */}
            <ArrowUpRight className="absolute bottom-2 right-2 size-3 translate-x-1 translate-y-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-3 sm:right-3 sm:size-3.5" />
          </div>
        ),
      )}
    </section>
  );
};

export default React.memo(OrderStats);
