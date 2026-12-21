import React, { useState } from "react";
import { useSelector } from "react-redux";

// Icons
import { ArrowUpDown } from "lucide-react";

// Components
import Input from "../../../components/UI/Input";
import Button from "../../../components/UI/Button";

const orderFilters = [
  "All Orders",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const OrdersSection = ({
  selectedOrders,
  setSelectedOrders,
  ordersCount = 0,
  filteredOrdersCount = 0,
  children,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [lastSearch, setLastSearch] = useState("");
  const { isLoading } = useSelector((state) => state.orders);

  const searchHandler = (e) => {
    const newVal = e.target.value;
    setSearchQuery(newVal);
    if (newVal === "" && lastSearch) {
      setSelectedOrders((prev) => ({
        ...prev,
        page: 1,
        search: newVal,
      }));

      setLastSearch(newVal);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (isLoading) return;
    setSelectedOrders((prev) => ({
      ...prev,
      search: searchQuery,
    }));

    setLastSearch(searchQuery);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-bg-card shadow sm:rounded-2xl">
      {/* SECTION HEADER */}
      <div className="border-b border-border p-3 min-[400px]:p-4 sm:p-5 md:p-6">
        {/* HEADER */}
        <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-start sm:justify-between">
          {/* TITLE & DESCRIPTION */}
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold tracking-tight text-text-primary min-[375px]:text-base min-[400px]:text-[17px] sm:text-lg">
              Your Orders
            </h2>

            <p className="mt-1 text-[10px] leading-relaxed text-text-secondary min-[375px]:text-[11px] sm:text-[13px]">
              Manage and track all your purchases.
            </p>
          </div>

          {/* COUNTS & SORT */}
          <div className="flex items-center justify-between gap-2 sm:shrink-0 sm:justify-end">
            {/* ORDERS COUNTS */}
            <div className="inline-flex shrink-0 items-center gap-2.5 rounded-lg border border-border/70 bg-bg-hover/50 px-2.5 py-1.5 min-[400px]:gap-3 min-[400px]:px-3 sm:gap-4 sm:rounded-xl sm:px-3.5 sm:py-2">
              {/* FILTERED */}
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] font-bold leading-none tabular-nums text-primary min-[400px]:text-sm sm:text-base">
                  {Number(filteredOrdersCount).toLocaleString()}
                </span>

                <span className="text-[9px] font-medium text-text-secondary min-[400px]:text-[10px] sm:text-xs">
                  Matching
                </span>
              </div>

              {/* DIVIDER */}
              <span className="h-4 w-px shrink-0 bg-border sm:h-5" />

              {/* TOTAL */}
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] font-bold leading-none tabular-nums text-text-primary min-[400px]:text-sm sm:text-base">
                  {Number(ordersCount).toLocaleString()}
                </span>

                <span className="text-[9px] font-medium text-text-secondary min-[400px]:text-[10px] sm:text-xs">
                  Total
                </span>
              </div>
            </div>

            {/* SORT */}
            <Button
              type="button"
              variant="outlined"
              size="auto"
              active={selectedOrders.sort === "-createdAt"}
              startIcon={<ArrowUpDown className="size-3" />}
              className="!shrink-0 !shadow-none"
              onClick={() => {
                setSelectedOrders((prev) => ({
                  ...prev,
                  sort: prev.sort === "-createdAt" ? "createdAt" : "-createdAt",
                }));
              }}
            >
              <span className="whitespace-nowrap text-[9px] min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
                Newest First
              </span>
            </Button>
          </div>
        </div>

        {/* SEARCH */}
        <form className="w-full" onSubmit={submitHandler}>
          <Input
            search={true}
            value={searchQuery}
            placeholder="Search by order ID..."
            onChange={searchHandler}
            searchButton={searchQuery || lastSearch}
          />
        </form>

        {/* FILTERS */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 min-[375px]:gap-2 min-[400px]:mt-4 sm:gap-2.5">
          {orderFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              variant="outlined"
              size="auto"
              active={
                selectedOrders.orderStatus ===
                (filter === "All Orders" ? "" : filter.toLowerCase())
              }
              onClick={() => {
                if (
                  (filter === "All Orders" &&
                    selectedOrders.orderStatus === "") ||
                  selectedOrders.orderStatus === filter.toLowerCase()
                )
                  return;

                setSelectedOrders((prev) => ({
                  ...prev,
                  page: 1,
                  orderStatus:
                    filter === "All Orders" ? "" : filter.toLowerCase(),
                }));
              }}
              className="!shadow-none"
            >
              <span className="whitespace-nowrap text-[9px] min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-[13px]">
                {filter}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* ORDERS LIST */}
      <div className="bg-bg-card p-3.5 min-[400px]:p-4 sm:p-5 md:p-6">
        {children}
      </div>
    </section>
  );
};

export default React.memo(OrdersSection);
