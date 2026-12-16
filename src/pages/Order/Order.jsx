import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// Components
import OrdersHeader from "./Components/OrdersHeader";
import OrderStats from "./Components/OrderStats";
import OrdersSection from "./Components/OrdersSection";
import OrderCard from "./Components/OrderCard";
import OrdersEmptyState from "./Components/OrdersEmptyState";
import Pagination from "../../components/UI/Pagination";

// Skeletons
import OrderCardSkeleton from "./Skeletons/OrderCardSkeleton";

// thunks
import { fetchOrders } from "../../features/order/thunks/fetchOrders";

// utils
import { queueOrderRequest } from "../../features/order/utils/orderQueue";

const SKELETON_COUNT = 3;

const Orders = () => {
  const dispatch = useDispatch();
  const [selectedOrders, setSelectedOrders] = useState({
    page: 1,
    limit: 5,
    search: "",
    orderStatus: "",
    sort: "-createdAt",
  });

  const {
    orders = [],
    isLoading,
    currentPage,
    totalPages,
    ordersStats,
    totalOrders,
    nextPage,
    prevPage,
  } = useSelector((store) => store.orders);

  useEffect(() => {
    const fetchOrdersData = async () => {
      try {
        await queueOrderRequest(() =>
          dispatch(fetchOrders(selectedOrders)).unwrap(),
        );
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrdersData();
  }, [dispatch, selectedOrders]);

  // Scroll to top when Page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <main className="section-container min-h-screen bg-bg-primary">
      <div className="mx-auto w-full space-y-6 sm:space-y-8">
        {/* PAGE HEADER */}
        <OrdersHeader ordersCount={ordersStats?.totalOrders || 0} />

        {/* ORDER STATS */}
        <OrderStats />

        {/* ORDERS SECTION */}
        <OrdersSection
          selectedOrders={selectedOrders}
          setSelectedOrders={setSelectedOrders}
          ordersCount={ordersStats?.totalOrders || 0}
          filteredOrdersCount={totalOrders || 0}
        >
          <div className="space-y-4">
            {isLoading ? (
              // LOADING SKELETONS
              Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                <OrderCardSkeleton key={`order-skeleton-${index}`} />
              ))
            ) : orders.length > 0 ? (
              // ORDERS LIST
              orders.map((order) => <OrderCard key={order._id} order={order} />)
            ) : (
              <OrdersEmptyState
                status={
                  selectedOrders.orderStatus === ""
                    ? "all"
                    : selectedOrders.orderStatus
                }
              />
            )}
          </div>
        </OrdersSection>

        {/* PAGINATION */}
        {nextPage || prevPage ? (
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, value) => {
              if (currentPage === value) return;

              setSelectedOrders((prev) => ({
                ...prev,
                page: value,
              }));

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            disabled={isLoading}
          />
        ) : null}
      </div>
    </main>
  );
};

export default React.memo(Orders);
