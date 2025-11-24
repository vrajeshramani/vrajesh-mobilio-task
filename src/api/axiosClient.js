// src/api/axiosClient.js
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Attach auth token and CSRF token to requests
axiosClient.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Add CSRF token for state-changing requests
      const method = config.method?.toLowerCase();
      if (['post', 'put', 'patch', 'delete'].includes(method)) {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ||
                         localStorage.getItem('csrf_token') ||
                         'demo-csrf-token';
        config.headers['X-CSRF-Token'] = csrfToken;
      }
    } catch (error) {
      console.warn('Failed to access localStorage or CSRF token:', error);
    }

    return config;
  },
  (error) => {
    return Promise.reject({
      status: null,
      message: 'Failed to create request. Please try again.',
      originalError: error,
      isNetworkError: false,
      isTimeout: false,
    });
  }
);

// Normalize / centralize error handling for responses

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalizedError = {
      status: null,
      message: "Something went wrong. Please try again.",
      originalError: error,
      isNetworkError: false,
      isTimeout: false,
    };
    // Timeout
    if (error.code === "ECONNABORTED") {
      normalizedError.isTimeout = true;
      normalizedError.message = "Request timed out. Please check your connection.";
      return Promise.reject(normalizedError);
    }

    // No response from server (network error, CORS, offline, etc.)
    if (!error.response) {
      normalizedError.isNetworkError = true;
      const isOffline = navigator?.onLine === false
      if (isOffline) {
        normalizedError.message = "You appear to be offline. Check your internet connection.";
      } else {
        normalizedError.message =
          "Unable to reach the server. Please check your network connection.";
      }

      return Promise.reject(normalizedError);
    }

    // We have a response with a status code outside 2xx
    const { status, data } = error.response;
    normalizedError.status = status;

    // Try to extract a meaningful message from the backend
    const backendMessage =
      data?.message || data?.error || data?.detail || data?.title;

    // Fallback to some sensible defaults per status group
    if (status === 400) {
      normalizedError.message = backendMessage || "Invalid request.";
    } else if (status === 401) {
      normalizedError.message = backendMessage || "Your session has expired. Please log in again.";

      // Example of realistic handling: clear token
      try {
        localStorage.removeItem("auth_token");
      } catch (storageError) {
        console.warn("Failed to remove auth token:", storageError);
      }
      // Optionally redirect to login page:
      // window.location.href = "/login";
    } else if (status === 403) {
      normalizedError.message =
        backendMessage || "You do not have permission to perform this action.";
    } else if (status === 404) {
      normalizedError.message = backendMessage || "Requested resource was not found.";
    } else if (status >= 500) {
      normalizedError.message =
        backendMessage || "Server encountered an error. Please try again later.";
    } else if (backendMessage) {
      // any other status with a backend message
      normalizedError.message = backendMessage;
    }

    return Promise.reject(normalizedError);
  }
);

export default axiosClient;
