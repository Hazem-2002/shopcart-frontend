import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";

// Components
import CheckoutLoading from "./Components/CheckoutLoading.jsx";

const PIXEL_ELEMENT_ID = "paymob-checkout";

// PIXEL CUSTOM STYLE
const getPixelCustomStyle = () => {
  const styles = getComputedStyle(document.documentElement);

  const getColor = (variable, fallback) =>
    styles.getPropertyValue(variable).trim() || fallback;

  // Responsive Breakpoints
  const width = window.innerWidth;

  const isSmallMobile = width <= 374;
  const isMediumMobile = width <= 399;
  const isMobile = width <= 639;
  const isTablet = width <= 1023;

  // Theme Colors
  const primary = getColor("--primary", "#0d9488");
  const primaryActive = getColor("--primary-active", "#0f766e");
  const textWhite = getColor("--text-white", "#ffffff");
  const border = getColor("--border", "#e2e8f0");

  // Responsive Styles
  const responsive = {
    // Typography
    Font_Size_Label: isSmallMobile
      ? "10"
      : isMediumMobile
        ? "11"
        : isMobile
          ? "12"
          : "14",

    Font_Size_Input_Fields: isSmallMobile
      ? "11"
      : isMediumMobile
        ? "12"
        : isMobile
          ? "13"
          : "16",

    Font_Size_Payment_Button: isSmallMobile
      ? "12"
      : isMediumMobile
        ? "13"
        : isMobile
          ? "14"
          : "16",

    // Spacing
    Vertical_Padding: isSmallMobile
      ? "35"
      : isMobile
        ? "40"
        : isTablet
          ? "45"
          : "50",

    Vertical_Spacing_between_components: isSmallMobile
      ? "15"
      : isMobile
        ? "24"
        : isTablet
          ? "18"
          : "20",

    Container_Padding: "0",

    // Dimensions
    Radius_Border: isMobile ? "20" : "24",

    // Font Weights
    Font_Weight_Label: 500,
    Font_Weight_Input_Fields: 400,
    Font_Weight_Payment_Button: 600,
  };

  // Custom Style
  return {
    // Typography
    Font_Family: "inherit",

    Font_Size_Label: responsive.Font_Size_Label,
    Font_Size_Input_Fields: responsive.Font_Size_Input_Fields,
    Font_Size_Payment_Button: responsive.Font_Size_Payment_Button,

    Font_Weight_Label: responsive.Font_Weight_Label,
    Font_Weight_Input_Fields: responsive.Font_Weight_Input_Fields,
    Font_Weight_Payment_Button: responsive.Font_Weight_Payment_Button,

    // Container
    Color_Container: "transparent",
    Width_of_Container: "100%",

    Vertical_Padding: responsive.Vertical_Padding,

    Vertical_Spacing_between_components:
      responsive.Vertical_Spacing_between_components,

    Container_Padding: responsive.Container_Padding,

    // Theme Colors
    Color_Primary: primary,
    Color_Primary_Active: primaryActive,
    Color_Error: getColor("--danger", "#dc2626"),

    // Input Fields
    Color_Input_Fields: getColor("--bg-surface", "#ffffff"),
    Color_Border_Input_Fields: border,

    Text_Color_For_Label: getColor("--text-primary", "#0f172a"),
    Text_Color_For_Input_Fields: getColor("--text-primary", "#0f172a"),

    Color_For_Text_Placeholder: getColor("--text-placeholder", "#94a3b8"),

    // Payment Button
    Color_Border_Payment_Button: primary,
    Text_Color_For_Payment_Button: textWhite,

    // Dimensions
    Radius_Border: responsive.Radius_Border,

    // Localization
    Direction: "ltr",

    // Labels
    Label_Text: {
      cardLabel: "Card Information",
      savedCardsLabel: "Saved Cards",
      saveCardConsentLabel: "Save card for future payments",
      cardEndingLabel: "Ending in",
    },

    // Placeholders
    Placeholder_Text: {
      holderName: "Name as Shown on Card",
      cardNumber: "Card Number",
      expiryDate: "MM / YY",
      securityCode: "CVV / CVC",
    },

    // Errors
    Error_Text: {
      holderName: "Please enter the cardholder name",

      cardNumber: {
        required: "Card number is required",
        invalid: "Please enter a valid card number",
      },

      expiryDate: {
        required: "Expiry date is required",
        invalid: "Please enter a valid expiry date",
      },

      securityCode: "Please enter a valid security code",
    },

    // Buttons
    Button_Text: {
      viewSavedCardsBtn: "View Saved Cards",
      addNewCardBtn: "Add New Card",
      payBtn: "Pay Now",
    },

    // Hints
    Hint_Text: {
      saveCardConsentHint: "Your card details will be saved securely.",

      cvvModalTitle: "Security Code (CVV)",

      cvvVisaMastercardQuestion: "Do you have a Visa or Mastercard?",

      cvvVisaMastercardHint:
        "The 3-digit security code is located on the back of your card.",

      cvvAmexQuestion: "Do you have an American Express card?",

      cvvAmexHint:
        "The 4-digit security code is located on the front of your card.",
    },
  };
};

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
        }, 2750);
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
