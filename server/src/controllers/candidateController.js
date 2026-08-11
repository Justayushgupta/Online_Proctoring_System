import {
  candidateIdParamSchema,
  updateCandidateStatusSchema
} from "../validators/candidateValidator.js";

import {
  getCandidateProfile,
  getPublishedExams,
  getPublishedExamById,
  getAllCandidates,
  getCandidateById,
  updateCandidateStatus
} from "../services/candidateService.js";

import { successResponse } from "../utils/response.js";

export const getMyProfileController = async (
  req,
  res,
  next
) => {
  try {
    const candidate =
      await getCandidateProfile(
        req.user._id
      );

    return successResponse(
      res,
      200,
      "Candidate profile retrieved successfully",
      {
        candidate
      }
    );
  } catch (error) {
    next(error);
  }
};

export const getPublishedExamsController =
  async (req, res, next) => {
    try {
      const exams =
        await getPublishedExams();

      return successResponse(
        res,
        200,
        "Published exams retrieved successfully",
        {
          exams
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getPublishedExamController =
  async (req, res, next) => {
    try {
      const exam =
        await getPublishedExamById(
          req.params.examId
        );

      return successResponse(
        res,
        200,
        "Exam retrieved successfully",
        {
          exam
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getAllCandidatesController =
  async (req, res, next) => {
    try {
      const candidates =
        await getAllCandidates();

      return successResponse(
        res,
        200,
        "Candidates retrieved successfully",
        {
          candidates
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getCandidateController =
  async (req, res, next) => {
    try {
      const { candidateId } =
        candidateIdParamSchema.parse(
          req.params
        );

      const candidate =
        await getCandidateById(
          candidateId
        );

      return successResponse(
        res,
        200,
        "Candidate retrieved successfully",
        {
          candidate
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const updateCandidateStatusController =
  async (req, res, next) => {
    try {
      const { candidateId } =
        candidateIdParamSchema.parse(
          req.params
        );

      const { isActive } =
        updateCandidateStatusSchema.parse(
          req.body
        );

      const candidate =
        await updateCandidateStatus(
          candidateId,
          isActive
        );

      return successResponse(
        res,
        200,
        isActive
          ? "Candidate activated successfully"
          : "Candidate deactivated successfully",
        {
          candidate
        }
      );
    } catch (error) {
      next(error);
    }
  };