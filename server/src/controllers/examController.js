import {
  createExamSchema,
  updateExamSchema,
  createQuestionSchema,
  updateQuestionSchema
} from "../validators/examValidator.js";

import {
  createExam,
  getAllExams,
  getAvailableExams,
  getExamById,
  updateExam,
  deleteExam,
  addQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion
} from "../services/examService.js";

import { successResponse } from "../utils/response.js";

export const createExamController = async (
  req,
  res,
  next
) => {
  try {
    const data =
      createExamSchema.parse(req.body);

    const exam = await createExam(
      data,
      req.user._id
    );

    return successResponse(
      res,
      201,
      "Exam created successfully",
      {
        exam
      }
    );
  } catch (error) {
    next(error);
  }
};

export const getAllExamsController = async (
  req,
  res,
  next
) => {
  try {
    const exams = await getAllExams();

    return successResponse(
      res,
      200,
      "Exams retrieved successfully",
      {
        exams
      }
    );
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Candidate Available Exams
|--------------------------------------------------------------------------
*/
export const getAvailableExamsController =
  async (req, res, next) => {
    try {
      const exams =
        await getAvailableExams();

      return successResponse(
        res,
        200,
        "Available exams retrieved successfully",
        {
          exams
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const getExamController = async (
  req,
  res,
  next
) => {
  try {
    const exam = await getExamById(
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

export const updateExamController = async (
  req,
  res,
  next
) => {
  try {
    const data =
      updateExamSchema.parse(req.body);

    const exam = await updateExam(
      req.params.examId,
      data
    );

    return successResponse(
      res,
      200,
      "Exam updated successfully",
      {
        exam
      }
    );
  } catch (error) {
    next(error);
  }
};

export const deleteExamController = async (
  req,
  res,
  next
) => {
  try {
    const result = await deleteExam(
      req.params.examId
    );

    return successResponse(
      res,
      200,
      "Exam deleted successfully",
      result
    );
  } catch (error) {
    next(error);
  }
};

export const addQuestionController = async (
  req,
  res,
  next
) => {
  try {
    const data =
      createQuestionSchema.parse(
        req.body
      );

    const question = await addQuestion(
      req.params.examId,
      data
    );

    return successResponse(
      res,
      201,
      "Question added successfully",
      {
        question
      }
    );
  } catch (error) {
    next(error);
  }
};

export const getQuestionsController = async (
  req,
  res,
  next
) => {
  try {
    const questions =
      await getQuestions(
        req.params.examId
      );

    return successResponse(
      res,
      200,
      "Questions retrieved successfully",
      {
        questions
      }
    );
  } catch (error) {
    next(error);
  }
};

export const getQuestionController = async (
  req,
  res,
  next
) => {
  try {
    const question =
      await getQuestionById(
        req.params.examId,
        req.params.questionId
      );

    return successResponse(
      res,
      200,
      "Question retrieved successfully",
      {
        question
      }
    );
  } catch (error) {
    next(error);
  }
};

export const updateQuestionController =
  async (req, res, next) => {
    try {
      const data =
        updateQuestionSchema.parse(
          req.body
        );

      const question =
        await updateQuestion(
          req.params.examId,
          req.params.questionId,
          data
        );

      return successResponse(
        res,
        200,
        "Question updated successfully",
        {
          question
        }
      );
    } catch (error) {
      next(error);
    }
  };

export const deleteQuestionController =
  async (req, res, next) => {
    try {
      const result =
        await deleteQuestion(
          req.params.examId,
          req.params.questionId
        );

      return successResponse(
        res,
        200,
        "Question deleted successfully",
        result
      );
    } catch (error) {
      next(error);
    }
  };