import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

// Components
import CheckoutAddress from "./Components/CheckoutAddress";
import CheckoutPaymentSection from "./Components/CheckoutPaymentSection";
import CheckoutOrderSummary from "./Components/CheckoutOrderSummary";

// Skeletons
import CheckoutAddressSkeleton from "./Skeletons/CheckoutAddressSkeleton";
import CheckoutOrderSummarySkeleton from "./Skeletons/CheckoutOrderSummarySkeleton";

// thunks
import { createCheckout } from "../../features/payment/thunks/createCheckout";

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { clientSecret } = useSelector((store) => store.payment);
  const { cart, isLoading: cartLoading } = useSelector((store) => store.cart);
  const { selectedAddress, isLoading: addressLoading } = useSelector(
    (store) => store.addresses,
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // Create Payment Intent
  useEffect(() => {
    if (clientSecret) return;

    const createPaymentIntent = async () => {
      try {
        if (!selectedAddress) {
          navigate("/cart");
        }
        await dispatch(createCheckout()).unwrap();
      } catch (error) {
        console.log(error.message || "Failed to place order");
      }
    };

    createPaymentIntent();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cartItems = cart?.cartItems || [];

  return (
    <section className="section-container">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,1fr)] lg:gap-6 lg:gap-8">
        {/* Payment Section */}
        <div className="order-2 flex min-w-0 w-full flex-col gap-3.5 lg:sticky lg:top-26 lg:order-1 lg:gap-4">
          {/* Delivery Address */}
          {addressLoading ? (
            <CheckoutAddressSkeleton />
          ) : (
            <CheckoutAddress address={selectedAddress} />
          )}

          {/* Payment Details */}
          <CheckoutPaymentSection clientSecret={clientSecret} />
        </div>

        {/* Order Summary */}
        {cartLoading ? (
          <CheckoutOrderSummarySkeleton />
        ) : (
          <CheckoutOrderSummary cart={cart} cartItems={cartItems} />
        )}
      </div>
    </section>
  );
};

export default React.memo(Checkout);
