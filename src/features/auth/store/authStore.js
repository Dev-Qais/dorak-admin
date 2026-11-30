import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      // State
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresIn: null,
      isAuthenticated: false,

      // Actions
      login: ({ user, accessToken, refreshToken, expiresIn }) =>
        set({
          user,
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
        }),

      // Update tokens without logging out
      updateTokens: ({ accessToken, refreshToken, expiresIn }) =>
        set((state) => ({
          ...state,
          accessToken,
          refreshToken,
          expiresIn,
        })),

      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          expiresIn: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "dorak-auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useAuthStore;
