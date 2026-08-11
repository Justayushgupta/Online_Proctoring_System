import mongoose from "mongoose";

import Violation from "../models/Violation.js";
import Attempt from "../models/Attempt.js";
import User from "../models/User.js";
import Exam from "../models/Exam.js";

const createError = (
  message,
  statusCode
) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const escapeRegex = (
  value
) => {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
};

const getRiskFromViolations = (
  violations
) => {
  let score = 0;

  for (const violation of violations) {
    if (
      violation.severity ===
      "HIGH"
    ) {
      score += 3;
    } else if (
      violation.severity ===
      "MEDIUM"
    ) {
      score += 2;
    } else {
      score += 1;
    }
  }

  if (score >= 7) {
    return "HIGH";
  }

  if (score >= 3) {
    return "MEDIUM";
  }

  return "LOW";
};

const verifyActiveAttempt = async (
  attemptId,
  candidateId
) => {
  if (
    !mongoose.Types.ObjectId.isValid(
      attemptId
    )
  ) {
    throw createError(
      "Invalid attempt ID",
      400
    );
  }

  const attempt =
    await Attempt.findOne({
      _id: attemptId,
      candidateId
    });

  if (!attempt) {
    throw createError(
      "Attempt not found",
      404
    );
  }

  if (
    !["IN_PROGRESS"].includes(
      attempt.status
    )
  ) {
    throw createError(
      "Proctoring violations can only be recorded for an active attempt",
      400
    );
  }

  if (
    new Date() >=
    new Date(
      attempt.expiresAt
    )
  ) {
    throw createError(
      "Exam time has expired",
      400
    );
  }

  return attempt;
};

export const createViolation =
  async (
    attemptId,
    candidateId,
    data
  ) => {
    const attempt =
      await verifyActiveAttempt(
        attemptId,
        candidateId
      );

    const violation =
      await Violation.create({
        attemptId:
          attempt._id,

        candidateId:
          attempt.candidateId,

        examId:
          attempt.examId,

        type:
          data.type,

        severity:
          data.severity,

        timestamp:
          new Date(),

        details:
          data.details,

        metadata:
          data.metadata
      });

    const violations =
      await Violation.find({
        attemptId:
          attempt._id
      }).select(
        "severity"
      );

    const risk =
      getRiskFromViolations(
        violations
      );

    attempt.proctoringRisk =
      risk;

    await attempt.save();

    return {
      violation,
      proctoringRisk:
        risk
    };
  };

export const getCandidateViolations =
  async (
    candidateId
  ) => {
    return Violation.find({
      candidateId
    })
      .populate(
        "examId",
        "title duration totalMarks"
      )
      .sort({
        timestamp: -1
      });
  };

export const getAttemptViolations =
  async (
    attemptId
  ) => {
    const attempt =
      await Attempt.findById(
        attemptId
      )
        .populate(
          "candidateId",
          "name email"
        )
        .populate(
          "examId",
          "title duration totalMarks passingMarks"
        );

    if (!attempt) {
      throw createError(
        "Attempt not found",
        404
      );
    }

    const violations =
      await Violation.find({
        attemptId
      })
        .populate(
          "candidateId",
          "name email"
        )
        .populate(
          "examId",
          "title"
        )
        .sort({
          timestamp: 1
        });

    return {
      attempt,
      violations
    };
  };

export const getAllViolations =
  async ({
    examId,
    candidateId,
    attemptId,
    type,
    severity,
    search
  }) => {
    const filter = {};

    if (examId) {
      filter.examId =
        examId;
    }

    if (candidateId) {
      filter.candidateId =
        candidateId;
    }

    if (attemptId) {
      filter.attemptId =
        attemptId;
    }

    if (type) {
      filter.type = type;
    }

    if (severity) {
      filter.severity =
        severity;
    }

    if (
      search &&
      search.trim()
    ) {
      const regex =
        new RegExp(
          escapeRegex(
            search.trim()
          ),
          "i"
        );

      const [
        candidates,
        exams
      ] = await Promise.all([
        User.find({
          role: "CANDIDATE",
          $or: [
            {
              name: regex
            },
            {
              email: regex
            }
          ]
        })
          .select("_id")
          .lean(),

        Exam.find({
          title: regex
        })
          .select("_id")
          .lean()
      ]);

      const candidateIds =
        candidates.map(
          (candidate) =>
            candidate._id
        );

      const examIds =
        exams.map(
          (exam) =>
            exam._id
        );

      filter.$or = [
        {
          candidateId: {
            $in: candidateIds
          }
        },
        {
          examId: {
            $in: examIds
          }
        }
      ];
    }

    return Violation.find(
      filter
    )
      .populate(
        "candidateId",
        "name email"
      )
      .populate(
        "examId",
        "title"
      )
      .populate(
        "attemptId",
        "status score percentage proctoringRisk startedAt submittedAt"
      )
      .sort({
        timestamp: -1
      });
  };

export const getViolationStatistics =
  async () => {
    const [
      total,
      high,
      medium,
      low
    ] = await Promise.all([
      Violation.countDocuments(),

      Violation.countDocuments({
        severity: "HIGH"
      }),

      Violation.countDocuments({
        severity: "MEDIUM"
      }),

      Violation.countDocuments({
        severity: "LOW"
      })
    ]);

    return {
      total,
      high,
      medium,
      low
    };
  };

export const getViolationSummary =
  async (
    attemptId
  ) => {
    const attempt =
      await Attempt.findById(
        attemptId
      );

    if (!attempt) {
      throw createError(
        "Attempt not found",
        404
      );
    }

    const violations =
      await Violation.find({
        attemptId
      })
        .select(
          "type severity timestamp"
        )
        .sort({
          timestamp: 1
        });

    const summary = {
      total:
        violations.length,

      low: 0,

      medium: 0,

      high: 0,

      tabSwitches: 0,

      fullscreenExits: 0,

      faceNotDetected: 0,

      multipleFaces: 0,

      copyAttempts: 0,

      pasteAttempts: 0,

      rightClickAttempts: 0,

      keyboardShortcuts: 0,

      microphoneActivity: 0
    };

    for (const violation of violations) {
      if (
        violation.severity ===
        "LOW"
      ) {
        summary.low += 1;
      }

      if (
        violation.severity ===
        "MEDIUM"
      ) {
        summary.medium += 1;
      }

      if (
        violation.severity ===
        "HIGH"
      ) {
        summary.high += 1;
      }

      switch (
        violation.type
      ) {
        case "TAB_SWITCH":
          summary.tabSwitches += 1;
          break;

        case "FULLSCREEN_EXIT":
          summary.fullscreenExits += 1;
          break;

        case "FACE_NOT_DETECTED":
          summary.faceNotDetected += 1;
          break;

        case "MULTIPLE_FACES":
          summary.multipleFaces += 1;
          break;

        case "COPY_ATTEMPT":
          summary.copyAttempts += 1;
          break;

        case "PASTE_ATTEMPT":
          summary.pasteAttempts += 1;
          break;

        case "RIGHT_CLICK":
          summary.rightClickAttempts += 1;
          break;

        case "KEYBOARD_SHORTCUT":
          summary.keyboardShortcuts += 1;
          break;

        case "MICROPHONE_ACTIVITY":
          summary.microphoneActivity += 1;
          break;

        default:
          break;
      }
    }

    return {
      attemptId,
      risk:
        attempt.proctoringRisk,
      summary,
      violations
    };
  };