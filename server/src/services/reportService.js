import Attempt from "../models/Attempt.js";
import Exam from "../models/Exam.js";
import User from "../models/User.js";
import Violation from "../models/Violation.js";
import Question from "../models/Question.js";

const createError = (
  message,
  statusCode
) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const getAllReports =
  async (query = {}) => {
    const {
      search
    } = query;

    const filter = {
      status: {
        $in: [
          "SUBMITTED",
          "AUTO_SUBMITTED"
        ]
      }
    };

    if (
      search &&
      search.trim()
    ) {
      const searchRegex =
        new RegExp(
          search
            .trim()
            .replace(
              /[.*+?^${}()|[\]\\]/g,
              "\\$&"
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
              name: searchRegex
            },
            {
              email: searchRegex
            }
          ]
        })
          .select("_id")
          .lean(),

        Exam.find({
          title: searchRegex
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

    const attempts =
      await Attempt.find(filter)
        .populate(
          "candidateId",
          "name email role isActive"
        )
        .populate(
          "examId",
          "title description duration totalMarks passingMarks status"
        )
        .sort({
          submittedAt: -1,
          createdAt: -1
        })
        .lean();

    const reports =
      await Promise.all(
        attempts.map(
          async (attempt) => {
            const exam =
              attempt.examId;

            const answers =
              attempt.answers ||
              [];

            const correctAnswers =
              answers.filter(
                (answer) =>
                  answer.isCorrect ===
                  true
              ).length;

            const incorrectAnswers =
              answers.filter(
                (answer) =>
                  answer.isCorrect !==
                  true
              ).length;

            const totalQuestions =
              await Question.countDocuments(
                {
                  examId:
                    attempt.examId
                      ?._id
                }
              );

            const score =
              Number(
                attempt.score || 0
              );

            const totalMarks =
              Number(
                attempt.totalMarks ??
                  exam?.totalMarks ??
                  0
              );

            const percentage =
              attempt.percentage ??
              (
                totalMarks > 0
                  ? Number(
                      (
                        (score /
                          totalMarks) *
                        100
                      ).toFixed(2)
                    )
                  : 0
              );

            const passed =
              score >=
              Number(
                exam?.passingMarks ??
                  0
              );

            return {
              _id: attempt._id,

              attemptId:
                attempt._id,

              candidate:
                attempt.candidateId,

              candidateId:
                attempt.candidateId?._id,

              exam:
                exam,

              examId:
                exam?._id,

              score,

              totalMarks,

              passingMarks:
                exam?.passingMarks ??
                0,

              percentage,

              passed,

              result: passed
                ? "PASSED"
                : "NOT_PASSED",

              status:
                attempt.status,

              proctoringRisk:
                attempt.proctoringRisk,

              totalQuestions,

              correctAnswers,

              incorrectAnswers,

              startedAt:
                attempt.startedAt,

              submittedAt:
                attempt.submittedAt,

              completedAt:
                attempt.submittedAt,

              createdAt:
                attempt.createdAt
            };
          }
        )
      );

    return reports;
  };

export const getDashboardStats =
  async () => {
    const [
      totalExams,
      publishedExams,
      totalCandidates,
      totalAttempts,
      completedAttempts,
      flaggedAttempts,
      totalViolations
    ] = await Promise.all([
      Exam.countDocuments(),

      Exam.countDocuments({
        status: "PUBLISHED"
      }),

      User.countDocuments({
        role: "CANDIDATE"
      }),

      Attempt.countDocuments(),

      Attempt.countDocuments({
        status: {
          $in: [
            "SUBMITTED",
            "AUTO_SUBMITTED"
          ]
        }
      }),

      Attempt.countDocuments({
        proctoringRisk: {
          $in: [
            "MEDIUM",
            "HIGH"
          ]
        }
      }),

      Violation.countDocuments()
    ]);

    const scoreStats =
      await Attempt.aggregate([
        {
          $match: {
            status: {
              $in: [
                "SUBMITTED",
                "AUTO_SUBMITTED"
              ]
            }
          }
        },
        {
          $group: {
            _id: null,
            averagePercentage: {
              $avg: "$percentage"
            }
          }
        }
      ]);

    const averagePercentage =
      scoreStats.length > 0
        ? Number(
            scoreStats[0]
              .averagePercentage.toFixed(
                2
              )
          )
        : 0;

    return {
      exams: {
        total: totalExams,
        published:
          publishedExams
      },

      candidates: {
        total:
          totalCandidates
      },

      attempts: {
        total:
          totalAttempts,
        completed:
          completedAttempts,
        flagged:
          flaggedAttempts
      },

      violations: {
        total:
          totalViolations
      },

      performance: {
        averagePercentage
      }
    };
  };

export const getRecentAttempts =
  async (
    limit = 10
  ) => {
    const safeLimit =
      Math.min(
        Math.max(
          Number(limit) || 10,
          1
        ),
        50
      );

    return Attempt.find()
      .populate(
        "candidateId",
        "name email"
      )
      .populate(
        "examId",
        "title totalMarks passingMarks"
      )
      .select(
        "candidateId examId score percentage status proctoringRisk startedAt submittedAt createdAt"
      )
      .sort({
        createdAt: -1
      })
      .limit(safeLimit)
      .lean();
  };

export const getExamReport =
  async (
    examId
  ) => {
    const exam =
      await Exam.findById(
        examId
      ).select(
        "title description duration totalMarks passingMarks status"
      );

    if (!exam) {
      throw createError(
        "Exam not found",
        404
      );
    }

    const [
      totalAttempts,
      completedAttempts,
      passedAttempts,
      flaggedAttempts,
      scoreStats,
      violationCount
    ] = await Promise.all([
      Attempt.countDocuments({
        examId
      }),

      Attempt.countDocuments({
        examId,
        status: {
          $in: [
            "SUBMITTED",
            "AUTO_SUBMITTED"
          ]
        }
      }),

      Attempt.countDocuments({
        examId,
        status: {
          $in: [
            "SUBMITTED",
            "AUTO_SUBMITTED"
          ]
        },
        $expr: {
          $gte: [
            "$score",
            exam.passingMarks
          ]
        }
      }),

      Attempt.countDocuments({
        examId,
        proctoringRisk: {
          $in: [
            "MEDIUM",
            "HIGH"
          ]
        }
      }),

      Attempt.aggregate([
        {
          $match: {
            examId:
              exam._id,
            status: {
              $in: [
                "SUBMITTED",
                "AUTO_SUBMITTED"
              ]
            }
          }
        },
        {
          $group: {
            _id: null,
            averageScore: {
              $avg: "$score"
            },
            averagePercentage: {
              $avg: "$percentage"
            },
            highestScore: {
              $max: "$score"
            },
            lowestScore: {
              $min: "$score"
            }
          }
        }
      ]),

      Violation.countDocuments({
        examId
      })
    ]);

    const stats =
      scoreStats.length > 0
        ? {
            averageScore:
              Number(
                scoreStats[0]
                  .averageScore.toFixed(
                    2
                  )
              ),

            averagePercentage:
              Number(
                scoreStats[0]
                  .averagePercentage.toFixed(
                    2
                  )
              ),

            highestScore:
              scoreStats[0]
                .highestScore,

            lowestScore:
              scoreStats[0]
                .lowestScore
          }
        : {
            averageScore: 0,
            averagePercentage: 0,
            highestScore: 0,
            lowestScore: 0
          };

    const passRate =
      completedAttempts > 0
        ? Number(
            (
              (passedAttempts /
                completedAttempts) *
              100
            ).toFixed(2)
          )
        : 0;

    return {
      exam,

      attempts: {
        total:
          totalAttempts,
        completed:
          completedAttempts,
        passed:
          passedAttempts,
        flagged:
          flaggedAttempts
      },

      performance: {
        ...stats,
        passRate
      },

      violations: {
        total:
          violationCount
      }
    };
  };

export const getCandidateReport =
  async (
    candidateId
  ) => {
    const candidate =
      await User.findOne({
        _id: candidateId,
        role: "CANDIDATE"
      }).select(
        "name email role isActive createdAt"
      );

    if (!candidate) {
      throw createError(
        "Candidate not found",
        404
      );
    }

    const [
      totalAttempts,
      completedAttempts,
      passedAttempts,
      flaggedAttempts,
      scoreStats
    ] = await Promise.all([
      Attempt.countDocuments({
        candidateId
      }),

      Attempt.countDocuments({
        candidateId,
        status: {
          $in: [
            "SUBMITTED",
            "AUTO_SUBMITTED"
          ]
        }
      }),

      Attempt.aggregate([
        {
          $match: {
            candidateId:
              candidate._id,
            status: {
              $in: [
                "SUBMITTED",
                "AUTO_SUBMITTED"
              ]
            }
          }
        },
        {
          $lookup: {
            from: "exams",
            localField:
              "examId",
            foreignField:
              "_id",
            as: "exam"
          }
        },
        {
          $unwind:
            "$exam"
        },
        {
          $match: {
            $expr: {
              $gte: [
                "$score",
                "$exam.passingMarks"
              ]
            }
          }
        },
        {
          $count: "count"
        }
      ]),

      Attempt.countDocuments({
        candidateId,
        proctoringRisk: {
          $in: [
            "MEDIUM",
            "HIGH"
          ]
        }
      }),

      Attempt.aggregate([
        {
          $match: {
            candidateId:
              candidate._id,
            status: {
              $in: [
                "SUBMITTED",
                "AUTO_SUBMITTED"
              ]
            }
          }
        },
        {
          $group: {
            _id: null,
            averageScore: {
              $avg: "$score"
            },
            averagePercentage: {
              $avg: "$percentage"
            }
          }
        }
      ])
    ]);

    const stats =
      scoreStats.length > 0
        ? {
            averageScore:
              Number(
                scoreStats[0]
                  .averageScore.toFixed(
                    2
                  )
              ),

            averagePercentage:
              Number(
                scoreStats[0]
                  .averagePercentage.toFixed(
                    2
                  )
              )
          }
        : {
            averageScore: 0,
            averagePercentage: 0
          };

    const passed =
      passedAttempts.length > 0
        ? passedAttempts[0]
            .count
        : 0;

    return {
      candidate,

      attempts: {
        total:
          totalAttempts,
        completed:
          completedAttempts,
        passed,
        flagged:
          flaggedAttempts
      },

      performance: stats
    };
  };

export const getAttemptReport =
  async (
    attemptId
  ) => {
    const attempt =
      await Attempt.findById(
        attemptId
      )
        .populate(
          "candidateId",
          "name email role isActive"
        )
        .populate(
          "examId",
          "title description duration totalMarks passingMarks status"
        )
        .lean();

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
          "type severity timestamp details metadata"
        )
        .sort({
          timestamp: 1
        })
        .lean();

    const violationSummary = {
      total:
        violations.length,
      low: 0,
      medium: 0,
      high: 0
    };

    for (const violation of violations) {
      if (
        violation.severity ===
        "LOW"
      ) {
        violationSummary.low +=
          1;
      }

      if (
        violation.severity ===
        "MEDIUM"
      ) {
        violationSummary.medium +=
          1;
      }

      if (
        violation.severity ===
        "HIGH"
      ) {
        violationSummary.high +=
          1;
      }
    }

    const exam =
      attempt.examId;

    const passed =
      attempt.score >=
      exam.passingMarks;

    return {
      attempt: {
        _id:
          attempt._id,

        status:
          attempt.status,

        startedAt:
          attempt.startedAt,

        submittedAt:
          attempt.submittedAt,

        expiresAt:
          attempt.expiresAt,

        score:
          attempt.score,

        percentage:
          attempt.percentage,

        proctoringRisk:
          attempt.proctoringRisk
      },

      candidate:
        attempt.candidateId,

      exam,

      result: {
        score:
          attempt.score,

        percentage:
          attempt.percentage,

        passed
      },

      proctoring: {
        risk:
          attempt.proctoringRisk,

        summary:
          violationSummary,

        violations
      }
    };
  };

export const getExamAttempts =
  async (
    examId
  ) => {
    const exam =
      await Exam.findById(
        examId
      ).select(
        "title totalMarks passingMarks"
      );

    if (!exam) {
      throw createError(
        "Exam not found",
        404
      );
    }

    return Attempt.find({
      examId
    })
      .populate(
        "candidateId",
        "name email"
      )
      .select(
        "candidateId score percentage status proctoringRisk startedAt submittedAt createdAt"
      )
      .sort({
        createdAt: -1
      })
      .lean();
  };