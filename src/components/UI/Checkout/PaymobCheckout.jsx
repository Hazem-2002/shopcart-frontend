import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";

// Components
import CheckoutLoading from "./Components/CheckoutLoading.jsx";

import { getPixelCustomStyle } from "./Components/getPixelCustomStyle.js";

const PIXEL_ELEMENT_ID = "paymob-checkout";

// PAYMOB CHECKOUT
const PaymobCheckout = ({ clientSecret = null }) => {
  const pixelInstanceRef = useRef(null);
  const pixelElementRef = useRef(null);

  const navigate = useNavigate();
  const { mode } = useSelector((state) => state.theme);
  const { isloading } = useSelector((state) => state.payment);

  const [isSdkLoading, setIsSdkLoading] = useState(true);
  const [initializattionLoading, setInitializationLoading] = useState(true);
  const [isSdkReady, setIsSdkReady] = useState(false);

  const publicKey = import.meta.env.VITE_PAYMOB_PUBLIC_KEY;

  // LOAD PAYMOB SDK
  useEffect(() => {
    let isMounted = true;

    const loadSdk = async () => {
      try {
        if (!publicKey) {
          throw new Error("Paymob public key is missing.");
        }

        await import("paymob-pixel");

        if (typeof window.Pixel !== "function") {
          throw new Error("Paymob Pixel SDK is not available.");
        }

        if (isMounted) {
          setIsSdkReady(true);
        }
      } catch (error) {
        if (isMounted) {
          console.log(error.message || "Failed to load Paymob SDK.");
          navigate("/cart", { replace: true });
        }
      } finally {
        if (isMounted) {
          setIsSdkLoading(false);
        }
      }
    };

    loadSdk();

    return () => {
      isMounted = false;
    };
  }, [publicKey, navigate]);

  // INITIALIZE PAYMOB PIXEL
  useEffect(() => {
    if (!isSdkReady || !clientSecret || !publicKey) {
      return;
    }

    let animationFrameId;
    let isMounted = true;

    const initializePixel = () => {
      setInitializationLoading(true);

      try {
        const element = pixelElementRef.current;

        if (!element || !isMounted) return;

        // Reset Previous Content
        element.innerHTML = "";

        // Get Updated Theme Styles
        const customStyle = getPixelCustomStyle();

        // Initialize Pixel
        const pixel = new window.Pixel({
          publicKey,
          clientSecret,
          paymentMethods: ["card"],
          elementId: PIXEL_ELEMENT_ID,
          customStyle,
        });

        pixelInstanceRef.current = pixel;

        setTimeout(() => {
          setInitializationLoading(false);
        }, 3000);
      } catch (error) {
        if (!isMounted) return;

        console.error(
          error instanceof Error
            ? error.message
            : "Failed to initialize Paymob Pixel.",
        );

        navigate("/cart", { replace: true });
      }
    };

    animationFrameId = requestAnimationFrame(initializePixel);

    return () => {
      isMounted = false;

      cancelAnimationFrame(animationFrameId);

      pixelInstanceRef.current = null;
    };
  }, [isSdkReady, clientSecret, publicKey, mode, navigate]);

  if (isSdkLoading || isloading) {
    return <CheckoutLoading />;
  }

  if (!isSdkReady) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="relative w-full min-w-0 overflow-hidden min-h-[381px] min-[640px]:min-h-[389px] min-[665px]:min-h-[337px] min-[1024px]:min-h-[370px]">
      {/* Paymob Card Form */}
      <div
        key={mode}
        ref={pixelElementRef}
        id={PIXEL_ELEMENT_ID}
        className="w-full min-w-0"
        style={{ visibility: initializattionLoading ? "hidden" : "visible" }}
      />

      {initializattionLoading && (
        <div className="absolute top-0 right-0 size-full">
          <CheckoutLoading />
        </div>
      )}
    </div>
  );
};

export default PaymobCheckout;
