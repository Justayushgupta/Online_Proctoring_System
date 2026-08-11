import {
  getAllReports,
  getDashboardStats,
  getRecentAttempts,
  getExamReport,
  getCandidateReport,
  getAttemptReport,
  getExamAttempts
} from "../services/reportService.js";

import { successResponse } from "../utils/response.js";

export const getAllReportsController =
  async (req, res, next) => {
    try {
      const reports =
        await getAllReports(
          req.query
        );

      return successResponse(
        res,
        200,
        "Reports retrieved successfully",
        {
          reports
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getDashboardStatsController =
  async (req, res, next) => {
    try {
      const stats =
        await getDashboardStats();

      return successResponse(
        res,
        200,
        "Dashboard statistics retrieved successfully",
        {
          stats
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getRecentAttemptsController =
  async (req, res, next) => {
    try {
      const attempts =
        await getRecentAttempts(
          req.query.limit
        );

      return successResponse(
        res,
        200,
        "Recent attempts retrieved successfully",
        {
          attempts
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getExamReportController =
  async (req, res, next) => {
    try {
      const report =
        await getExamReport(
          req.params.examId
        );

      return successResponse(
        res,
        200,
        "Exam report retrieved successfully",
        {
          report
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getCandidateReportController =
  async (req, res, next) => {
    try {
      const report =
        await getCandidateReport(
          req.params.candidateId
        );

      return successResponse(
        res,
        200,
        "Candidate report retrieved successfully",
        {
          report
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getAttemptReportController =
  async (req, res, next) => {
    try {
      const report =
        await getAttemptReport(
          req.params.attemptId
        );

      return successResponse(
        res,
        200,
        "Attempt report retrieved successfully",
        {
          report
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getExamAttemptsController =
  async (req, res, next) => {
    try {
      const attempts =
        await getExamAttempts(
          req.params.examId
        );

      return successResponse(
        res,
        200,
        "Exam attempts retrieved successfully",
        {
          attempts
        }
      );
    } catch (error) {
      next(error);
    }
  };