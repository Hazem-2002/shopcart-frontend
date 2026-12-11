import api from "../axios";

export const createCheckoutRequest = async () => api.post("/payments/checkout");
