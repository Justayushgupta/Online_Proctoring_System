import api from "./api.js";

export const getExams = async () => {
  const response = await api.get("/exams");

  return response.data;
};

export const getExamById = async (examId) => {
  const response = await api.get(
    `/exams/${examId}`
  );

  return response.data;
};

export const createExam = async (data) => {
  const response = await api.post(
    "/exams",
    data
  );

  return response.data;
};

export const updateExam = async (
  examId,
  data
) => {
  const response = await api.patch(
    `/exams/${examId}`,
    data
  );

  return response.data;
};

export const deleteExam = async (
  examId
) => {
  const response = await api.delete(
    `/exams/${examId}`
  );

  return response.data;
};

export const createQuestion = async (
  examId,
  data
) => {
  const response = await api.post(
    `/exams/${examId}/questions`,
    data
  );

  return response.data;
};

export const updateQuestion = async (
  examId,
  questionId,
  data
) => {
  const response = await api.patch(
    `/exams/${examId}/questions/${questionId}`,
    data
  );

  return response.data;
};

export const deleteQuestion = async (
  examId,
  questionId
) => {
  const response = await api.delete(
    `/exams/${examId}/questions/${questionId}`
  );

  return response.data;
};