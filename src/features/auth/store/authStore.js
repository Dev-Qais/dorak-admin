import { create } from "zustand";

const useAuthStore = create((set) => ({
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

  logout: () =>
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresIn: null,
      isAuthenticated: false,
    }),
}));

export default useAuthStore;
