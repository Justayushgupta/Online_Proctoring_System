import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid ID format"
  );

const violationTypes = [
  "TAB_SWITCH",
  "FULLSCREEN_EXIT",
  "FACE_NOT_DETECTED",
  "MULTIPLE_FACES",
  "COPY_ATTEMPT",
  "PASTE_ATTEMPT",
  "RIGHT_CLICK",
  "KEYBOARD_SHORTCUT",
  "MICROPHONE_ACTIVITY"
];

const severityTypes = [
  "LOW",
  "MEDIUM",
  "HIGH"
];

export const attemptIdParamSchema = z.object({
  attemptId: objectIdSchema
});

export const violationIdParamSchema = z.object({
  violationId: objectIdSchema
});

export const createViolationSchema = z.object({
  type: z.enum(violationTypes),

  severity: z.enum(severityTypes),

  details: z
    .string()
    .trim()
    .max(
      1000,
      "Violation details cannot exceed 1000 characters"
    )
    .optional()
    .default(""),

  metadata: z
    .record(z.string(), z.unknown())
    .optional()
    .default({})
});