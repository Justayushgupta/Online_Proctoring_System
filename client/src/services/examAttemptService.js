import api from "./api.js";

export const getExamForCandidate = async (
  examId
) => {
  const response = await api.get(
    `/exams/${examId}`
  );

  return response.data;
};

export const startAttempt = async (
  examId
) => {
  const response = await api.post(
    `/attempts/exam/${examId}/start`
  );

  return response.data;
};

export const saveAnswer = async (
  attemptId,
  questionId,
  selectedAnswer
) => {
  const response = await api.patch(
    `/attempts/${attemptId}/answer`,
    {
      questionId,
      selectedAnswer
    }
  );

  return response.data;
};

export const submitAttempt = async (
  attemptId
) => {
  const response = await api.post(
    `/attempts/${attemptId}/submit`
  );

  return response.data;
};

export const getAttempt = async (
  attemptId
) => {
  const response = await api.get(
    `/attempts/${attemptId}`
  );

  return response.data;
};

export const getAttemptResult =
  async (attemptId) => {
    const response = await api.get(
      `/attempts/${attemptId}/result`
    );

    return response.data;
  };