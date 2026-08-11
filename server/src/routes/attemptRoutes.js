import express from "express";

import {
  startAttemptController,
  getAttemptController,
  saveAnswerController,
  submitAttemptController,
  getCandidateAttemptsController,
  getAttemptResultController
} from "../controllers/attemptController.js";

import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authenticate);
router.use(authorize("CANDIDATE"));

/*
|--------------------------------------------------------------------------
| Attempt Routes
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| Get Candidate Attempts
|--------------------------------------------------------------------------
| IMPORTANT:
| This route MUST come before /:attemptId
|--------------------------------------------------------------------------
*/
router.get(
  "/my",
  getCandidateAttemptsController
);

router.get(
  "/",
  getCandidateAttemptsController
);

router.post(
  "/exam/:examId/start",
  startAttemptController
);

router.get(
  "/:attemptId",
  getAttemptController
);

router.patch(
  "/:attemptId/answer",
  saveAnswerController
);

router.post(
  "/:attemptId/submit",
  submitAttemptController
);

router.get(
  "/:attemptId/result",
  getAttemptResultController
);

export default router;