import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Exam title is required"],
      trim: true,
      minlength: [3, "Exam title must be at least 3 characters"],
      maxlength: [200, "Exam title cannot exceed 200 characters"]
    },

    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: ""
    },

    duration: {
      type: Number,
      required: [true, "Exam duration is required"],
      min: [1, "Exam duration must be at least 1 minute"]
    },

    totalMarks: {
      type: Number,
      required: [true, "Total marks are required"],
      min: [1, "Total marks must be greater than 0"]
    },

    passingMarks: {
      type: Number,
      required: [true, "Passing marks are required"],
      min: [0, "Passing marks cannot be negative"]
    },

    instructions: {
      type: [String],
      default: []
    },

    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED", "CLOSED"],
      default: "DRAFT"
    },

    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
      }
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

examSchema.index({
  createdBy: 1
});

examSchema.index({
  status: 1
});

const Exam = mongoose.model("Exam", examSchema);

export default Exam;