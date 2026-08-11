import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,

  isAuthenticated: false,

  isLoading: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: Boolean(user),
      isLoading: false
    }),

  clearUser: () =>
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false
    }),

  setLoading: (isLoading) =>
    set({
      isLoading
    })
}));

export default useAuthStore;