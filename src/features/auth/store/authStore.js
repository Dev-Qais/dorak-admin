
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

      // Save authentication data after login
      login: ({ user, accessToken, refreshToken, expiresIn }) =>
        set({
          user,
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
          isInitializing: false,
        }),

      // Update tokens after successful refresh
      updateTokens: ({ accessToken, refreshToken, expiresIn }) =>
        set({
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
        }),

      // Update user data
      setUser: (user) => set({ user }),

      // Finish initial authentication check
      finishInitialization: () =>
        set({
          isInitializing: false,
        }),

      // Clear authentication data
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
      name: "dorak-website-auth",

      storage: createJSONStorage(() => sessionStorage),

      // Persist only the refresh token
      partialize: (state) => ({
        refreshToken: state.refreshToken,
      }),

      // Finish hydration after reading sessionStorage
      onRehydrateStorage: () => (state) => {
        state?.finishInitialization();
      },
    },
  ),
);

export default useAuthStore;
