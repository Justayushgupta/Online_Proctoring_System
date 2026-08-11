import express from "express";

import {
  createExamController,
  getAllExamsController,
  getAvailableExamsController,
  getExamController,
  updateExamController,
  deleteExamController,
  addQuestionController,
  getQuestionsController,
  getQuestionController,
  updateQuestionController,
  deleteQuestionController
} from "../controllers/examController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authenticate);

/*
|--------------------------------------------------------------------------
| Candidate Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/available",
  authorize("CANDIDATE"),
  getAvailableExamsController
);

/*
|--------------------------------------------------------------------------
| Exam Details
|--------------------------------------------------------------------------
|
| Both ADMIN and CANDIDATE can access the exam details endpoint.
|
| ADMIN:
| - Can access exam details from admin panel.
|
| CANDIDATE:
| - Can access exam details before starting an attempt.
|
*/

router.get(
  "/:examId",
  (req, res, next) => {
    const role = req.user?.role;

    if (
      role !== "ADMIN" &&
      role !== "CANDIDATE"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have permission to access this resource"
      });
    }

    next();
  },
  getExamController
);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.use(authorize("ADMIN"));

router.post(
  "/",
  createExamController
);

router.get(
  "/",
  getAllExamsController
);

router.patch(
  "/:examId",
  updateExamController
);

router.delete(
  "/:examId",
  deleteExamController
);

router.post(
  "/:examId/questions",
  addQuestionController
);

router.get(
  "/:examId/questions",
  getQuestionsController
);

router.get(
  "/:examId/questions/:questionId",
  getQuestionController
);

router.patch(
  "/:examId/questions/:questionId",
  updateQuestionController
);

router.delete(
  "/:examId/questions/:questionId",
  deleteQuestionController
);

export default router;