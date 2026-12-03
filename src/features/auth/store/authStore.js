import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresIn: null,

      isAuthenticated: false,
      isInitializing: true,

      login: ({ user, accessToken, refreshToken, expiresIn }) =>
        set({
          user,
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
          isInitializing: false,
        }),

      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          expiresIn: null,
          isAuthenticated: false,
          isInitializing: false,
        }),
    }),
    {
      name: "dorak-admin-auth",
      storage: createJSONStorage(() => sessionStorage),

      partialize: (state) => ({
        refreshToken: state.refreshToken,
      }),
    },
  ),
);

export default useAuthStore;