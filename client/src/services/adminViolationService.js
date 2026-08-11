import api from "./api.js";

export const getViolations = async (
  params = {}
) => {
  const response = await api.get(
    "/violations",
    {
      params
    }
  );

  return response.data;
};

export const getViolationById = async (
  violationId
) => {
  const response = await api.get(
    `/violations/${violationId}`
  );

  return response.data;
};

export const getViolationStatistics =
  async () => {
    const response = await api.get(
      "/violations/statistics"
    );

    return response.data;
  };