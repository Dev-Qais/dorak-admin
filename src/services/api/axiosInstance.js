import axios from "axios";
import useAuthStore from "../../features/auth/store/authStore";

const API_BASE_URL = "https://dorakapi-production.up.railway.app/api/v1";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Separate request for refreshing tokens
// Prevents the refresh request from entering the same interceptors.
const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Shared promise: only one refresh request at a time.
let refreshPromise = null;

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = useAuthStore.getState().accessToken;

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    // Do not refresh when authentication endpoints fail.
    const isAuthRequest =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/refresh") ||
      requestUrl.includes("/auth/logout");

    if (isAuthRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const authStore = useAuthStore.getState();
    const currentRefreshToken = authStore.refreshToken;

    if (!currentRefreshToken) {
      authStore.logout();
      return Promise.reject(error);
    }

    try {
      // Reuse an existing refresh request if one is already running.
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post("/auth/refresh", {
            refreshToken: currentRefreshToken,
          })
          .then(({ data }) => {
            if (!data.accessToken || !data.refreshToken) {
              throw new Error("Invalid refresh response");
            }

            useAuthStore.getState().updateTokens({
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
              expiresIn: data.expiresIn,
            });

            return data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      // Retry the original request with the new access token.
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      // Refresh failed: the session can no longer be continued.
      useAuthStore.getState().logout();

      return Promise.reject(refreshError);
    }
  },
);

export default axiosInstance;
