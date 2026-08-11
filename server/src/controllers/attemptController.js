import {
  examIdParamSchema,
  attemptIdParamSchema,
  saveAnswerSchema
} from "../validators/attemptValidator.js";

import {
  startAttempt,
  getAttempt,
  saveAnswer,
  submitAttempt,
  getCandidateAttempts,
  getAttemptResult
} from "../services/attemptService.js";

import { successResponse } from "../utils/response.js";

export const startAttemptController =
  async (req, res, next) => {
    try {
      const { examId } =
        examIdParamSchema.parse(
          req.params
        );

      const result =
        await startAttempt(
          examId,
          req.user._id
        );

      return successResponse(
        res,
        result.resumed ? 200 : 201,
        result.resumed
          ? "Exam attempt resumed successfully"
          : "Exam attempt started successfully",
        {
          attempt: result.attempt,
          questions: result.questions,
          resumed: result.resumed
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getAttemptController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const attempt =
        await getAttempt(
          attemptId,
          req.user._id
        );

      return successResponse(
        res,
        200,
        "Attempt retrieved successfully",
        {
          attempt
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const saveAnswerController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const {
        questionId,
        selectedAnswer
      } = saveAnswerSchema.parse(
        req.body
      );

      const attempt =
        await saveAnswer(
          attemptId,
          req.user._id,
          questionId,
          selectedAnswer
        );

      return successResponse(
        res,
        200,
        "Answer saved successfully",
        {
          attemptId: attempt._id,
          questionId,
          saved: true
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const submitAttemptController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const result =
        await submitAttempt(
          attemptId,
          req.user._id
        );

      return successResponse(
        res,
        200,
        result.alreadySubmitted
          ? "Attempt was already submitted"
          : "Exam submitted successfully",
        {
          attempt: result.attempt,
          alreadySubmitted:
            result.alreadySubmitted
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getCandidateAttemptsController =
  async (req, res, next) => {
    try {
      const attempts =
        await getCandidateAttempts(
          req.user._id
        );

      return successResponse(
        res,
        200,
        "Candidate attempts retrieved successfully",
        {
          attempts
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getAttemptResultController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const result =
        await getAttemptResult(
          attemptId,
          req.user._id
        );

      return successResponse(
        res,
        200,
        "Attempt result retrieved successfully",
        {
          result
        }
      );
    } catch (error) {
      next(error);
    }
  };