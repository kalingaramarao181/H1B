import axios from "axios";
import { baseUrl } from "../Config/env";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get("jwtToken");

    // Public routes that don't need token
    const publicRoutes = ["/login", "/register"];

    const isPublic = publicRoutes.some((route) =>
      config.url?.includes(route)
    );

    if (token && !isPublic) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;