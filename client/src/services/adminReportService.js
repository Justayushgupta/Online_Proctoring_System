import api from "./api.js";

export const getAdminReports = async (
  params = {}
) => {
  const response = await api.get(
    "/reports",
    {
      params
    }
  );

  return response.data;
};

export const getExamReport = async (
  examId
) => {
  const response = await api.get(
    `/reports/exams/${examId}`
  );

  return response.data;
};

export const getCandidateReport =
  async (candidateId) => {
    const response = await api.get(
      `/reports/candidates/${candidateId}`
    );

    return response.data;
  };