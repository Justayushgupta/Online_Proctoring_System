import {
  attemptIdParamSchema,
  createViolationSchema
} from "../validators/violationValidator.js";

import {
  createViolation,
  getCandidateViolations,
  getAttemptViolations,
  getAllViolations,
  getViolationSummary,
  getViolationStatistics
} from "../services/violationService.js";

import { successResponse } from "../utils/response.js";

export const createViolationController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const data =
        createViolationSchema.parse(
          req.body
        );

      const result =
        await createViolation(
          attemptId,
          req.user._id,
          data
        );

      return successResponse(
        res,
        201,
        "Proctoring violation recorded successfully",
        {
          violation:
            result.violation,

          proctoringRisk:
            result.proctoringRisk
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getCandidateViolationsController =
  async (req, res, next) => {
    try {
      const violations =
        await getCandidateViolations(
          req.user._id
        );

      return successResponse(
        res,
        200,
        "Candidate violations retrieved successfully",
        {
          violations
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getAttemptViolationsController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const result =
        await getAttemptViolations(
          attemptId
        );

      return successResponse(
        res,
        200,
        "Attempt violations retrieved successfully",
        result
      );
    } catch (error) {
      next(error);
    }
  };

export const getAllViolationsController =
  async (req, res, next) => {
    try {
      const {
        examId,
        candidateId,
        attemptId,
        type,
        severity,
        search
      } = req.query;

      const violations =
        await getAllViolations({
          examId,
          candidateId,
          attemptId,
          type,
          severity,
          search
        });

      return successResponse(
        res,
        200,
        "Violations retrieved successfully",
        {
          violations
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getViolationSummaryController =
  async (req, res, next) => {
    try {
      const { attemptId } =
        attemptIdParamSchema.parse(
          req.params
        );

      const summary =
        await getViolationSummary(
          attemptId
        );

      return successResponse(
        res,
        200,
        "Violation summary retrieved successfully",
        {
          summary
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getViolationStatisticsController =
  async (req, res, next) => {
    try {
      const statistics =
        await getViolationStatistics();

      return successResponse(
        res,
        200,
        "Violation statistics retrieved successfully",
        {
          statistics
        }
      );
    } catch (error) {
      next(error);
    }
  };