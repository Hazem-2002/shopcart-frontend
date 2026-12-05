export const formatPrice = (price, maximumFractionDigits = 0) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: maximumFractionDigits,
  }).format(price);
