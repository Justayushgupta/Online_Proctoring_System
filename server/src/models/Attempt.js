import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true
    },

    selectedAnswer: {
      type: String,
      trim: true,
      uppercase: true,
      default: null
    },

    isCorrect: {
      type: Boolean,
      default: false
    },

    marksObtained: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    _id: false
  }
);

const attemptSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
      index: true
    },

    startedAt: {
      type: Date,
      required: true,
      default: Date.now
    },

    submittedAt: {
      type: Date,
      default: null
    },

    expiresAt: {
      type: Date,
      required: true
    },

    answers: {
      type: [answerSchema],
      default: []
    },

    score: {
      type: Number,
      default: 0,
      min: 0
    },

    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    status: {
      type: String,
      enum: [
        "IN_PROGRESS",
        "SUBMITTED",
        "AUTO_SUBMITTED",
        "ABANDONED"
      ],
      default: "IN_PROGRESS",
      index: true
    },

    proctoringRisk: {
      type: String,
      enum: [
        "LOW",
        "MEDIUM",
        "HIGH"
      ],
      default: "LOW"
    }
  },
  {
    timestamps: true
  }
);

attemptSchema.index({
  candidateId: 1,
  examId: 1
});

attemptSchema.index({
  candidateId: 1,
  status: 1
});

attemptSchema.index({
  expiresAt: 1,
  status: 1
});

const Attempt = mongoose.model(
  "Attempt",
  attemptSchema
);

export default Attempt;