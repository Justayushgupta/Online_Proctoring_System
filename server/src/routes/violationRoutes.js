import express from "express";

import {
  createViolationController,
  getCandidateViolationsController,
  getAttemptViolationsController,
  getAllViolationsController,
  getViolationSummaryController,
  getViolationStatisticsController
} from "../controllers/violationController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Candidate Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/attempt/:attemptId",
  authenticate,
  authorize("CANDIDATE"),
  createViolationController
);

router.get(
  "/my",
  authenticate,
  authorize("CANDIDATE"),
  getCandidateViolationsController
);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/statistics",
  authenticate,
  authorize("ADMIN"),
  getViolationStatisticsController
);

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  getAllViolationsController
);

router.get(
  "/attempt/:attemptId",
  authenticate,
  authorize("ADMIN"),
  getAttemptViolationsController
);

router.get(
  "/attempt/:attemptId/summary",
  authenticate,
  authorize("ADMIN"),
  getViolationSummaryController
);

export default router;