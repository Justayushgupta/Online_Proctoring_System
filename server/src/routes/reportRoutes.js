import express from "express";

import {
  getAllReportsController,
  getDashboardStatsController,
  getRecentAttemptsController,
  getExamReportController,
  getCandidateReportController,
  getAttemptReportController,
  getExamAttemptsController
} from "../controllers/reportController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authenticate);
router.use(authorize("ADMIN"));

router.get(
  "/",
  getAllReportsController
);

router.get(
  "/dashboard",
  getDashboardStatsController
);

router.get(
  "/recent-attempts",
  getRecentAttemptsController
);

router.get(
  "/exams/:examId",
  getExamReportController
);

router.get(
  "/exams/:examId/attempts",
  getExamAttemptsController
);

router.get(
  "/candidates/:candidateId",
  getCandidateReportController
);

router.get(
  "/attempts/:attemptId",
  getAttemptReportController
);

export default router;