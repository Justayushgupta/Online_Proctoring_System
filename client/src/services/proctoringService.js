import api from "./api.js";

export const startProctoring = async (
  attemptId
) => {
  const response = await api.post(
    "/proctoring/start",
    {
      attemptId
    }
  );

  return response.data;
};

export const recordProctoringEvent = async ({
  attemptId,
  type,
  severity = "LOW",
  metadata = {}
}) => {
  const response = await api.post(
    "/proctoring/events",
    {
      attemptId,
      type,
      severity,
      metadata
    }
  );

  return response.data;
};

export const sendProctoringHeartbeat =
  async (attemptId) => {
    const response = await api.post(
      "/proctoring/heartbeat",
      {
        attemptId
      }
    );

    return response.data;
  };

export const stopProctoring = async (
  attemptId
) => {
  const response = await api.post(
    "/proctoring/end",
    {
      attemptId
    }
  );

  return response.data;
};