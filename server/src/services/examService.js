import Exam from "../models/Exam.js";
import Question from "../models/Question.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const createExam = async (data, userId) => {
  const exam = await Exam.create({
    ...data,
    createdBy: userId
  });

  return exam;
};

export const getAllExams = async () => {
  return Exam.find()
    .populate("createdBy", "name email")
    .populate(
      "questions",
      "question options marks order"
    )
    .sort({ createdAt: -1 });
};

/*
|--------------------------------------------------------------------------
| Get Available Exams For Candidate
|--------------------------------------------------------------------------
| Only PUBLISHED exams are available to candidates.
| Correct answers are intentionally excluded.
|--------------------------------------------------------------------------
*/
export const getAvailableExams = async () => {
  return Exam.find({
    status: "PUBLISHED"
  })
    .select(
      "title description duration totalMarks passingMarks instructions status questions createdAt"
    )
    .populate(
      "questions",
      "question options marks order"
    )
    .sort({ createdAt: -1 });
};

export const getExamById = async (examId) => {
  const exam = await Exam.findById(examId)
    .populate("createdBy", "name email")
    .populate(
      "questions",
      "question options correctAnswer marks explanation order"
    );

  if (!exam) {
    throw createError("Exam not found", 404);
  }

  return exam;
};

export const updateExam = async (
  examId,
  updateData
) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw createError("Exam not found", 404);
  }

  if (
    updateData.passingMarks !== undefined &&
    updateData.totalMarks === undefined &&
    updateData.passingMarks > exam.totalMarks
  ) {
    throw createError(
      "Passing marks cannot exceed total marks",
      400
    );
  }

  if (
    updateData.totalMarks !== undefined &&
    updateData.passingMarks === undefined &&
    exam.passingMarks > updateData.totalMarks
  ) {
    throw createError(
      "Total marks cannot be less than passing marks",
      400
    );
  }

  if (
    updateData.totalMarks !== undefined &&
    updateData.passingMarks !== undefined &&
    updateData.passingMarks > updateData.totalMarks
  ) {
    throw createError(
      "Passing marks cannot exceed total marks",
      400
    );
  }

  Object.assign(exam, updateData);

  await exam.save();

  return exam;
};

export const deleteExam = async (examId) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw createError("Exam not found", 404);
  }

  await Question.deleteMany({
    examId: exam._id
  });

  await Exam.findByIdAndDelete(examId);

  return {
    deletedExamId: examId
  };
};

export const addQuestion = async (
  examId,
  questionData
) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw createError("Exam not found", 404);
  }

  const existingQuestion =
    await Question.findOne({
      examId,
      order: questionData.order
    });

  if (existingQuestion) {
    throw createError(
      `Question order ${questionData.order} already exists in this exam`,
      409
    );
  }

  const question = await Question.create({
    ...questionData,
    examId
  });

  exam.questions.push(question._id);

  await exam.save();

  return question;
};

export const getQuestions = async (examId) => {
  const exam = await Exam.findById(examId).select(
    "_id"
  );

  if (!exam) {
    throw createError("Exam not found", 404);
  }

  return Question.find({
    examId
  }).sort({
    order: 1
  });
};

export const getQuestionById = async (
  examId,
  questionId
) => {
  const question = await Question.findOne({
    _id: questionId,
    examId
  });

  if (!question) {
    throw createError(
      "Question not found",
      404
    );
  }

  return question;
};

export const updateQuestion = async (
  examId,
  questionId,
  updateData
) => {
  const question = await Question.findOne({
    _id: questionId,
    examId
  });

  if (!question) {
    throw createError(
      "Question not found",
      404
    );
  }

  if (updateData.order !== undefined) {
    const existingQuestion =
      await Question.findOne({
        examId,
        order: updateData.order,
        _id: {
          $ne: questionId
        }
      });

    if (existingQuestion) {
      throw createError(
        `Question order ${updateData.order} already exists in this exam`,
        409
      );
    }
  }

  if (
    updateData.options &&
    !updateData.correctAnswer &&
    !updateData.options.some(
      (option) =>
        option.value ===
        question.correctAnswer
    )
  ) {
    throw createError(
      "Existing correct answer is not present in the new options",
      400
    );
  }

  if (
    updateData.correctAnswer &&
    !updateData.options &&
    !question.options.some(
      (option) =>
        option.value ===
        updateData.correctAnswer
    )
  ) {
    throw createError(
      "Correct answer must match one of the existing options",
      400
    );
  }

  Object.assign(question, updateData);

  await question.save();

  return question;
};

export const deleteQuestion = async (
  examId,
  questionId
) => {
  const question = await Question.findOne({
    _id: questionId,
    examId
  });

  if (!question) {
    throw createError(
      "Question not found",
      404
    );
  }

  await Question.findByIdAndDelete(
    questionId
  );

  await Exam.findByIdAndUpdate(
    examId,
    {
      $pull: {
        questions: questionId
      }
    }
  );

  return {
    deletedQuestionId: questionId
  };
};