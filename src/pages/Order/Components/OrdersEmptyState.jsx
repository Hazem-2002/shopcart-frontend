import React from "react";

// Icons
import {
  ShoppingBag,
  Clock3,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";

// Status Config
const emptyStateConfig = {
  all: {
    title: "No Orders Yet",
    description:
      "You haven't placed any orders yet. Your shopping journey starts here!",
    icon: ShoppingBag,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/10",
  },
  pending: {
    title: "No Pending Orders",
    description:
      "You don't have any orders waiting for confirmation at the moment.",
    icon: Clock3,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/10",
  },
  processing: {
    title: "No Orders Processing",
    description:
      "There are currently no orders being prepared. Check back later!",
    icon: Package,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/10",
  },
  shipped: {
    title: "No Shipped Orders",
    description: "You don't have any orders on their way to you right now.",
    icon: Truck,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/10",
  },
  delivered: {
    title: "No Delivered Orders",
    description:
      "Your delivered orders will appear here once your purchases arrive.",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/10",
  },
  cancelled: {
    title: "No Cancelled Orders",
    description: "Great! You don't have any cancelled orders in your history.",
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/10",
  },
};

const OrdersEmptyState = ({ status = "all" }) => {
  const config = emptyStateConfig[status] || emptyStateConfig.all;

  const { title, description, icon: Icon, color, bg, border } = config;

  return (
    <div className="relative flex min-h-[230px] w-full min-w-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-bg-card px-3 py-8 text-center min-[375px]:min-h-[245px] min-[375px]:px-4 sm:min-h-[290px] sm:rounded-2xl sm:px-6 sm:py-10 lg:min-h-[320px] lg:rounded-3xl">
      {/* ICON */}
      <div className="relative mb-4 shrink-0 sm:mb-6">
        {/* DECORATIVE CIRCLE */}
        <div
          className={`absolute -inset-2 rounded-full border border-dashed sm:-inset-3 ${border}`}
        />

        {/* MAIN ICON */}
        <div
          className={`relative flex size-14 items-center justify-center rounded-[19px] border shadow-sm min-[375px]:size-16 sm:size-[76px] sm:rounded-[26px] lg:size-[88px] lg:rounded-[30px] ${bg} ${border} ${color}`}
        >
          <Icon
            className="size-7 min-[375px]:size-8 sm:size-9 lg:size-11"
            strokeWidth={1.6}
          />
        </div>

        {/* FLOATING ICON */}
        <div
          className={`absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border-2 border-bg-card shadow-sm min-[375px]:size-6 sm:-right-2 sm:-top-2 sm:size-7 ${bg} ${color}`}
        >
          <Sparkles className="size-2.5 sm:size-3.5" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative w-full max-w-[320px] min-w-0">
        <h3 className="text-[13px] font-bold leading-snug tracking-tight text-text-primary min-[375px]:text-sm sm:text-base lg:text-lg">
          {title}
        </h3>

        <p className="mx-auto mt-1.5 max-w-[280px] text-[10px] font-normal leading-relaxed text-text-secondary min-[375px]:text-[11px] sm:mt-2 sm:text-xs lg:text-sm">
          {description}
        </p>
      </div>

      {/* BOTTOM ACCENT */}
      <div
        className={`absolute bottom-0 left-1/2 h-[2px] w-14 -translate-x-1/2 rounded-full min-[375px]:w-16 sm:w-20 ${bg}`}
      />
    </div>
  );
};

export default React.memo(OrdersEmptyState);
