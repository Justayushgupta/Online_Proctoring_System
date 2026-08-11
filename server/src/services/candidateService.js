import User from "../models/User.js";
import Exam from "../models/Exam.js";
import Question from "../models/Question.js";
//import Attempt from "../models/Attempt.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const sanitizeCandidate = (user) => {
  const candidate = user.toObject
    ? user.toObject()
    : { ...user };

  delete candidate.password;

  return candidate;
};

export const getCandidateProfile = async (candidateId) => {
  const candidate = await User.findOne({
    _id: candidateId,
    role: "CANDIDATE"
  });

  if (!candidate) {
    throw createError(
      "Candidate not found",
      404
    );
  }

  return sanitizeCandidate(candidate);
};

export const getPublishedExams = async () => {
  const exams = await Exam.find({
    status: "PUBLISHED"
  })
    .select(
      "title description duration totalMarks passingMarks instructions status questions createdAt"
    )
    .sort({
      createdAt: -1
    })
    .lean();

  return exams.map((exam) => ({
    _id: exam._id,
    title: exam.title,
    description: exam.description,
    duration: exam.duration,
    totalMarks: exam.totalMarks,
    passingMarks: exam.passingMarks,
    instructions: exam.instructions,
    status: exam.status,
    questionCount: exam.questions.length,
    createdAt: exam.createdAt
  }));
};

export const getPublishedExamById = async (
  examId
) => {
  const exam = await Exam.findOne({
    _id: examId,
    status: "PUBLISHED"
  })
    .select(
      "title description duration totalMarks passingMarks instructions status questions createdAt"
    )
    .lean();

  if (!exam) {
    throw createError(
      "Published exam not found",
      404
    );
  }

  const questions = await Question.find({
    examId: exam._id
  })
    .select(
      "_id question options marks order"
    )
    .sort({
      order: 1
    })
    .lean();

  return {
    _id: exam._id,
    title: exam.title,
    description: exam.description,
    duration: exam.duration,
    totalMarks: exam.totalMarks,
    passingMarks: exam.passingMarks,
    instructions: exam.instructions,
    status: exam.status,
    questionCount: questions.length,
    questions
  };
};

export const getAllCandidates = async () => {
  const candidates = await User.find({
    role: "CANDIDATE"
  })
    .select(
      "name email role isActive createdAt updatedAt"
    )
    .sort({
      createdAt: -1
    })
    .lean();

  return candidates;
};

// export const getCandidateById = async (
//   candidateId
// ) => {
//   const candidate = await User.findOne({
//     _id: candidateId,
//     role: "CANDIDATE"
//   })
//     .select(
//       "name email role isActive createdAt updatedAt"
//     )
//     .lean();

//   if (!candidate) {
//     throw createError(
//       "Candidate not found",
//       404
//     );
//   }

//   let attemptCount = 0;

//   if (Attempt) {
//     attemptCount = await Attempt.countDocuments({
//       candidateId
//     });
//   }

//   return {
//     ...candidate,
//     attemptCount
//   };
// };

export const getCandidateById = async (
  candidateId
) => {
  const candidate = await User.findOne({
    _id: candidateId,
    role: "CANDIDATE"
  })
    .select(
      "name email role isActive createdAt updatedAt"
    )
    .lean();

  if (!candidate) {
    throw createError(
      "Candidate not found",
      404
    );
  }

  return candidate;
};

export const updateCandidateStatus = async (
  candidateId,
  isActive
) => {
  const candidate = await User.findOne({
    _id: candidateId,
    role: "CANDIDATE"
  });

  if (!candidate) {
    throw createError(
      "Candidate not found",
      404
    );
  }

  candidate.isActive = isActive;

  await candidate.save();

  return sanitizeCandidate(candidate);
};