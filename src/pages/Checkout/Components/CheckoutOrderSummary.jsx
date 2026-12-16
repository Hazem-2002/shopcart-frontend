import React from "react";

// Components
import OrderSummaryHeader from "./OrderSummaryHeader";
import CheckoutProductCard from "./CheckoutProductCard";
import PriceSummary from "./CheckoutPriceSummary";

const CheckoutOrderSummary = ({ cart, cartItems }) => {
  return (
    <aside className="min-w-0 overflow-hidden rounded-2xl border border-border lg:sticky lg:top-26 bg-bg-card shadow order-1 lg:order-2">
      <OrderSummaryHeader cart={cart} />

      <div className="divide-y divide-border px-4 min-[400px]:px-5 sm:px-6">
        {cartItems.map((item) =>
          item.variants?.length ? (
            item.variants.map((variant) => (
              <CheckoutProductCard
                key={variant._id}
                product={item.product}
                variant={variant}
                quantity={variant.quantity}
              />
            ))
          ) : (
            <CheckoutProductCard
              key={item._id}
              product={item.product}
              quantity={item.quantity}
            />
          ),
        )}
      </div>

      <PriceSummary cart={cart} />
    </aside>
  );
};

export default React.memo(CheckoutOrderSummary);
