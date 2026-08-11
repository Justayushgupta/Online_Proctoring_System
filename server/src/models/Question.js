import mongoose from "mongoose";

const optionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },

    value: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    }
  },
  {
    _id: false
  }
);

const questionSchema = new mongoose.Schema(
  {
    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
      index: true
    },

    question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
      minlength: [1, "Question cannot be empty"],
      maxlength: [2000, "Question cannot exceed 2000 characters"]
    },

    options: {
      type: [optionSchema],
      required: true,
      validate: {
        validator: (options) => options.length >= 2,
        message: "A question must have at least 2 options"
      }
    },

    correctAnswer: {
      type: String,
      required: [true, "Correct answer is required"],
      trim: true,
      uppercase: true
    },

    marks: {
      type: Number,
      required: [true, "Question marks are required"],
      min: [1, "Question marks must be at least 1"]
    },

    explanation: {
      type: String,
      trim: true,
      maxlength: [2000, "Explanation cannot exceed 2000 characters"],
      default: ""
    },

    order: {
      type: Number,
      required: [true, "Question order is required"],
      min: [1, "Question order must be at least 1"]
    }
  },
  {
    timestamps: true
  }
);

questionSchema.index({
  examId: 1,
  order: 1
});

const Question = mongoose.model(
  "Question",
  questionSchema
);

export default Question;