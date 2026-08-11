import api from "./api.js";

export const getDashboardStats = async () => {
  const response = await api.get(
    "/reports/dashboard"
  );

  return response.data;
};

export const getRecentAttempts = async (
  limit = 10
) => {
  const response = await api.get(
    "/reports/recent-attempts",
    {
      params: {
        limit
      }
    }
  );

  return response.data;
};