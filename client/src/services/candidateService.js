import api from "./api.js";

export const getAvailableExams = async () => {
  const response = await api.get(
    "/exams/available"
  );

  return response.data;
};

export const getMyAttempts = async () => {
  const response = await api.get(
    "/attempts/my"
  );

  return response.data;
};

export const getMyAttemptById = async (
  attemptId
) => {
  const response = await api.get(
    `/attempts/${attemptId}`
  );

  return response.data;
};