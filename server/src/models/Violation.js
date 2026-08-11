import mongoose from "mongoose";

const violationSchema = new mongoose.Schema(
  {
    attemptId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attempt",
      required: true,
      index: true
    },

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

    type: {
      type: String,
      enum: [
        "TAB_SWITCH",
        "FULLSCREEN_EXIT",
        "FACE_NOT_DETECTED",
        "MULTIPLE_FACES",
        "COPY_ATTEMPT",
        "PASTE_ATTEMPT",
        "RIGHT_CLICK",
        "KEYBOARD_SHORTCUT",
        "MICROPHONE_ACTIVITY"
      ],
      required: true,
      index: true
    },

    severity: {
      type: String,
      enum: [
        "LOW",
        "MEDIUM",
        "HIGH"
      ],
      required: true
    },

    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
      index: true
    },

    details: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  {
    timestamps: true
  }
);

violationSchema.index({
  attemptId: 1,
  timestamp: -1
});

violationSchema.index({
  candidateId: 1,
  timestamp: -1
});

violationSchema.index({
  examId: 1,
  timestamp: -1
});

const Violation = mongoose.model(
  "Violation",
  violationSchema
);

export default Violation;