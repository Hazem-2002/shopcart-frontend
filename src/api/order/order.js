import api from "../axios";

export const getUserOrders = (params) => api.get(`users/me/orders?${params}`);

export const getUserOrdersStats = () => api.get(`users/me/order-stats`);
