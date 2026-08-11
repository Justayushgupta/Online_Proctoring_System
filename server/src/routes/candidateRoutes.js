import express from "express";

import {
  getMyProfileController,
  getPublishedExamsController,
  getPublishedExamController,
  getAllCandidatesController,
  getCandidateController,
  updateCandidateStatusController
} from "../controllers/candidateController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Candidate Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/me",
  authenticate,
  authorize("CANDIDATE"),
  getMyProfileController
);

router.get(
  "/exams",
  authenticate,
  authorize("CANDIDATE"),
  getPublishedExamsController
);

router.get(
  "/exams/:examId",
  authenticate,
  authorize("CANDIDATE"),
  getPublishedExamController
);

/*
|--------------------------------------------------------------------------
| Admin Candidate Management
|--------------------------------------------------------------------------
*/

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  getAllCandidatesController
);

router.get(
  "/:candidateId",
  authenticate,
  authorize("ADMIN"),
  getCandidateController
);

router.patch(
  "/:candidateId/status",
  authenticate,
  authorize("ADMIN"),
  updateCandidateStatusController
);

export default router;