import { create } from "zustand";

const isDev = import.meta.env.DEV;

const useAuthStore = create((set) => ({
  // State
  user: null,
  token: null,
  isAuthenticated: isDev,
  isLoading: false,

  // Actions
  login: (user, token) =>
    set({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    }),

  logout: () =>
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    }),

  setLoading: (isLoading) => set({ isLoading }),
}));

export default useAuthStore;
