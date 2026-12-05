import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";

import router from "./app/router";
import axiosInstance from "./services/api/axiosInstance";
import useAuthStore from "./features/auth/store/authStore";

let restoreSessionPromise = null;

function App() {
  useEffect(() => {
    if (!restoreSessionPromise) {
      restoreSessionPromise = (async () => {
        const { refreshToken, logout } = useAuthStore.getState();

        if (!refreshToken) {
          useAuthStore.setState({ isInitializing: false });
          return;
        }

        try {
          const { data } = await axiosInstance.post("/auth/refresh", {
            refreshToken,
          });

          useAuthStore.setState({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            expiresIn: data.expiresIn,
            isAuthenticated: true,
            isInitializing: false,
          });
        } catch {
          logout();
        }
      })();
    }
  }, []);

  return <RouterProvider router={router} />;
}

export default App;