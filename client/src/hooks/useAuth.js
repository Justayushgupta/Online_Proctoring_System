import { useCallback } from "react";

import useAuthStore from "../store/authStore.js";

import {
  loginUser,
  logoutUser,
  getCurrentUser,
  registerCandidate
} from "../services/authService.js";

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    setUser,
    clearUser,
    setLoading
  } = useAuthStore();

  const login = useCallback(
    async (credentials) => {
      const response =
        await loginUser(credentials);

      setUser(response.data.user);

      return response;
    },
    [setUser]
  );

  const register = useCallback(
    async (data) => {
      const response =
        await registerCandidate(data);

      setUser(response.data.user);

      return response;
    },
    [setUser]
  );

  const logout = useCallback(
    async () => {
      try {
        await logoutUser();
      } finally {
        clearUser();
      }
    },
    [clearUser]
  );

  const loadCurrentUser =
    useCallback(async () => {
      try {
        setLoading(true);

        const response =
          await getCurrentUser();

        setUser(response.data.user);

        return response.data.user;
      } catch {
        clearUser();

        return null;
      }
    }, [
      setLoading,
      setUser,
      clearUser
    ]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    loadCurrentUser
  };
};