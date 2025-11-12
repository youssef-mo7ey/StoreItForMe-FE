import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import toast from "react-hot-toast";

// Track active requests
let activeRequests = 0;

// Store reference to loading handlers (from ApiLoadingContext)
let loadingHandlers: {
  startLoading: () => void;
  stopLoading: () => void;
} | null = null;

// Function to set loading handlers (called by ApiLoadingConnector)
export const setLoadingHandlers = (handlers: {
  startLoading: () => void;
  stopLoading: () => void;
}) => {
  loadingHandlers = handlers;
};

// Create axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 30000,
  withCredentials: true, // Send cookies automatically
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Request Interceptor - Start loading
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Increment active requests counter
    activeRequests++;

    // Start loading via context
    if (loadingHandlers) {
      loadingHandlers.startLoading();
    }

    return config;
  },
  (error: AxiosError) => {
    // Decrement counter on request error
    activeRequests--;

    // Stop loading if no active requests
    if (activeRequests === 0 && loadingHandlers) {
      loadingHandlers.stopLoading();
    }

    return Promise.reject(error);
  }
);

// Response Interceptor - Stop loading & handle errors
axiosInstance.interceptors.response.use(
  (response) => {
    // Decrement counter on success
    activeRequests--;

    // Stop loading if no more active requests
    if (activeRequests === 0 && loadingHandlers) {
      loadingHandlers.stopLoading();
    }

    return response;
  },
  (error: AxiosError) => {
    // Decrement counter on error
    activeRequests--;

    // Stop loading if no more active requests
    if (activeRequests === 0 && loadingHandlers) {
      loadingHandlers.stopLoading();
    }

    // Check if this request should skip showing toast
    // @ts-expect-error - custom config property
    const skipErrorToast = error.config?.skipErrorToast;

    // Only show toast if not explicitly skipped
    if (!skipErrorToast) {
      const message =
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
      toast.error(message);
    }

    // Log specific error cases (optional)
    if (error.response) {
      switch (error.response.status) {
        case 401:
          console.error("Unauthorized access");
          break;
        case 403:
          console.error("Forbidden access");
          break;
        case 404:
          console.error("Resource not found");
          break;
        case 500:
          console.error("Server error");
          break;
      }
    } else if (error.request) {
      console.error("Network error - no response received");
    } else {
      console.error("Request setup error");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
