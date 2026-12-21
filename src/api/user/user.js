import api from "../axios";

export const fetchCurrentUserRequest = () => api.get("/users/me");

export const updateCurrentUserRequest = (data) => api.patch("/users/me", data);
