import axios from "axios";
import useAuthStore from "../../features/auth/store/authStore";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured");
}

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// 1. إرفاق التوكن مع كل طلب
axiosInstance.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// 2. معالجة انتهاء صلاحية التوكن وتجديده تلقائياً (single-flight)
let refreshPromise = null;

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const code = error.response?.data?.code;

    if (
      status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes("/auth/login") &&
      !originalRequest?.url?.includes("/auth/refresh")
    ) {
      if (code === "token_expired") {
        originalRequest._retry = true;
        try {
          if (!refreshPromise) {
            const { refreshToken } = useAuthStore.getState();
            refreshPromise = axios
              .post(`${axiosInstance.defaults.baseURL}/auth/refresh`, {
                refreshToken,
              })
              .then((res) => {
                useAuthStore.setState({
                  accessToken: res.data.accessToken,
                  refreshToken: res.data.refreshToken,
                  expiresIn: res.data.expiresIn,
                });
                return res.data.accessToken;
              })
              .finally(() => {
                refreshPromise = null;
              });
          }

          const newAccessToken = await refreshPromise;
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosInstance(originalRequest);
        } catch {
          useAuthStore.getState().logout();
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
          return Promise.reject(error);
        }
      }

      if (code === "refresh_race") {
        originalRequest._retry = true;
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const { accessToken } = useAuthStore.getState();
        if (accessToken) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axiosInstance(originalRequest);
        }
      }

      useAuthStore.getState().logout();
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
