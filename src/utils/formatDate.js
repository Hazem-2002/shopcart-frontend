export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-EG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
