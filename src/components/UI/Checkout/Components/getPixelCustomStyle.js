export const getPixelCustomStyle = () => {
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