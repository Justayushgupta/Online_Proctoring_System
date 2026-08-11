import Attempt from "../models/Attempt.js";
import Exam from "../models/Exam.js";
import Question from "../models/Question.js";

const createError = (
  message,
  statusCode
) => {
  const error = new Error(message);

  error.statusCode = statusCode;

  return error;
};

const calculatePercentage = (
  score,
  totalMarks
) => {
  if (
    !totalMarks ||
    totalMarks <= 0
  ) {
    return 0;
  }

  return Number(
    (
      (score / totalMarks) *
      100
    ).toFixed(2)
  );
};

const calculateResult = async (
  attempt
) => {
  const questions =
    await Question.find({
      examId: attempt.examId
    }).lean();

  let score = 0;

  const questionMap =
    new Map(
      questions.map(
        (question) => [
          question._id.toString(),
          question
        ]
      )
    );

  const evaluatedAnswers =
    attempt.answers.map(
      (answer) => {
        const question =
          questionMap.get(
            answer.questionId.toString()
          );

        if (!question) {
          return {
            ...answer.toObject(),
            isCorrect: false,
            marksObtained: 0
          };
        }

        const isCorrect =
          Boolean(
            answer.selectedAnswer
          ) &&
          answer.selectedAnswer ===
            question.correctAnswer;

        const marksObtained =
          isCorrect
            ? question.marks
            : 0;

        score += marksObtained;

        return {
          ...answer.toObject(),
          isCorrect,
          marksObtained
        };
      }
    );

  attempt.answers =
    evaluatedAnswers;

  attempt.score = score;

  const exam =
    await Exam.findById(
      attempt.examId
    ).select(
      "totalMarks passingMarks"
    );

  if (!exam) {
    throw createError(
      "Exam associated with this attempt was not found",
      404
    );
  }

  attempt.percentage =
    calculatePercentage(
      score,
      exam.totalMarks
    );

  return {
    score,
    percentage:
      attempt.percentage,
    totalMarks:
      exam.totalMarks,
    passingMarks:
      exam.passingMarks,
    passed:
      score >=
      exam.passingMarks
  };
};

const getAttemptForCandidate =
  async (
    attemptId,
    candidateId
  ) => {
    const attempt =
      await Attempt.findOne({
        _id: attemptId,
        candidateId
      }).populate(
        "examId",
        "title duration totalMarks passingMarks"
      );

    if (!attempt) {
      throw createError(
        "Attempt not found",
        404
      );
    }

    return attempt;
  };

const checkAndAutoSubmit =
  async (attempt) => {
    if (
      attempt.status !==
      "IN_PROGRESS"
    ) {
      return attempt;
    }

    if (
      new Date() <
      new Date(
        attempt.expiresAt
      )
    ) {
      return attempt;
    }

    await calculateResult(
      attempt
    );

    attempt.status =
      "AUTO_SUBMITTED";

    attempt.submittedAt =
      new Date();

    await attempt.save();

    return attempt;
  };

/*
|--------------------------------------------------------------------------
| Start Attempt
|--------------------------------------------------------------------------
|
| IMPORTANT:
| This implementation does not use MongoDB transactions.
|
| The local MongoDB instance is running as a standalone server,
| so MongoDB transactions are not supported.
|
*/

export const startAttempt =
  async (
    examId,
    candidateId
  ) => {
    const exam =
      await Exam.findOne({
        _id: examId,
        status: "PUBLISHED"
      }).lean();

    if (!exam) {
      throw createError(
        "Published exam not found",
        404
      );
    }

    const questions =
      await Question.find({
        examId
      })
        .select(
          "_id question options marks order"
        )
        .sort({
          order: 1
        })
        .lean();

    if (
      questions.length === 0
    ) {
      throw createError(
        "This exam does not contain any questions",
        400
      );
    }

    const existingAttempt =
      await Attempt.findOne({
        candidateId,
        examId,
        status: {
          $in: [
            "IN_PROGRESS",
            "SUBMITTED",
            "AUTO_SUBMITTED"
          ]
        }
      }).sort({
        createdAt: -1
      });

    if (existingAttempt) {
      if (
        existingAttempt.status ===
        "IN_PROGRESS"
      ) {
        const updatedAttempt =
          await checkAndAutoSubmit(
            existingAttempt
          );

        if (
          updatedAttempt.status ===
          "IN_PROGRESS"
        ) {
          return {
            attempt:
              updatedAttempt,
            questions,
            resumed: true
          };
        }
      } else {
        throw createError(
          "You have already completed this exam",
          409
        );
      }
    }

    const startedAt =
      new Date();

    const expiresAt =
      new Date(
        startedAt.getTime() +
          exam.duration *
            60 *
            1000
      );

    const attempt =
      await Attempt.create({
        candidateId,
        examId,
        startedAt,
        expiresAt,
        answers: [],
        score: 0,
        percentage: 0,
        status: "IN_PROGRESS",
        proctoringRisk: "LOW"
      });

    return {
      attempt,
      questions,
      resumed: false
    };
  };

export const getAttempt =
  async (
    attemptId,
    candidateId
  ) => {
    let attempt =
      await getAttemptForCandidate(
        attemptId,
        candidateId
      );

    if (
      attempt.status ===
      "IN_PROGRESS"
    ) {
      attempt =
        await checkAndAutoSubmit(
          attempt
        );
    }

    return attempt;
  };

export const saveAnswer =
  async (
    attemptId,
    candidateId,
    questionId,
    selectedAnswer
  ) => {
    const attempt =
      await getAttemptForCandidate(
        attemptId,
        candidateId
      );

    if (
      attempt.status !==
      "IN_PROGRESS"
    ) {
      throw createError(
        "This attempt is no longer active",
        400
      );
    }

    if (
      new Date() >=
      new Date(
        attempt.expiresAt
      )
    ) {
      await calculateResult(
        attempt
      );

      attempt.status =
        "AUTO_SUBMITTED";

      attempt.submittedAt =
        new Date();

      await attempt.save();

      throw createError(
        "Exam time has expired and the attempt was automatically submitted",
        400
      );
    }

    const question =
      await Question.findOne({
        _id: questionId,
        examId: attempt.examId
      });

    if (!question) {
      throw createError(
        "Question does not belong to this exam",
        400
      );
    }

    const validOption =
      question.options.some(
        (option) =>
          option.value ===
          selectedAnswer
      );

    if (!validOption) {
      throw createError(
        "Selected answer is not a valid option",
        400
      );
    }

    const existingAnswerIndex =
      attempt.answers.findIndex(
        (answer) =>
          answer.questionId
            .toString() ===
          questionId.toString()
      );

    const answerData = {
      questionId,
      selectedAnswer,
      isCorrect: false,
      marksObtained: 0
    };

    if (
      existingAnswerIndex === -1
    ) {
      attempt.answers.push(
        answerData
      );
    } else {
      attempt.answers[
        existingAnswerIndex
      ] = answerData;
    }

    await attempt.save();

    return attempt;
  };

export const submitAttempt =
  async (
    attemptId,
    candidateId
  ) => {
    const attempt =
      await getAttemptForCandidate(
        attemptId,
        candidateId
      );

    if (
      attempt.status !==
      "IN_PROGRESS"
    ) {
      return {
        attempt,
        alreadySubmitted: true
      };
    }

    await calculateResult(
      attempt
    );

    attempt.status =
      new Date() >=
      new Date(
        attempt.expiresAt
      )
        ? "AUTO_SUBMITTED"
        : "SUBMITTED";

    attempt.submittedAt =
      new Date();

    await attempt.save();

    return {
      attempt,
      alreadySubmitted: false
    };
  };

export const getCandidateAttempts =
  async (
    candidateId
  ) => {
    return Attempt.find({
      candidateId
    })
      .populate(
        "examId",
        "title duration totalMarks passingMarks"
      )
      .select(
        "-answers.isCorrect -answers.marksObtained"
      )
      .sort({
        createdAt: -1
      });
  };

export const getAttemptResult =
  async (
    attemptId,
    candidateId
  ) => {
    const attempt =
      await getAttemptForCandidate(
        attemptId,
        candidateId
      );

    if (
      ![
        "SUBMITTED",
        "AUTO_SUBMITTED"
      ].includes(
        attempt.status
      )
    ) {
      throw createError(
        "Result is not available until the exam is submitted",
        400
      );
    }

    const exam =
      await Exam.findById(
        attempt.examId
      ).select(
        "title totalMarks passingMarks duration"
      );

    if (!exam) {
      throw createError(
        "Exam not found",
        404
      );
    }

    return {
      attemptId:
        attempt._id,

      exam: {
        _id: exam._id,
        title: exam.title,
        duration:
          exam.duration,
        totalMarks:
          exam.totalMarks,
        passingMarks:
          exam.passingMarks
      },

      score:
        attempt.score,

      percentage:
        attempt.percentage,

      passed:
        attempt.score >=
        exam.passingMarks,

      status:
        attempt.status,

      startedAt:
        attempt.startedAt,

      submittedAt:
        attempt.submittedAt,

      proctoringRisk:
        attempt.proctoringRisk
    };
  };