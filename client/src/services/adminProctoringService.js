import api from "./api.js";

export const getActiveProctoringAttempts =
  async () => {
    const response = await api.get(
      "/proctoring/active"
    );

    return response.data;
  };

export const getAttemptProctoringDetails =
  async (attemptId) => {
    const response = await api.get(
      `/proctoring/attempts/${attemptId}`
    );

    return response.data;
  };

export const getProctoringViolations =
  async (attemptId) => {
    const response = await api.get(
      `/proctoring/attempts/${attemptId}/violations`
    );

    return response.data;
  };