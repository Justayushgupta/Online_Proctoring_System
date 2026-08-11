import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid ID format"
  );

export const examIdParamSchema = z.object({
  examId: objectIdSchema
});

export const attemptIdParamSchema = z.object({
  attemptId: objectIdSchema
});

export const submitAttemptParamSchema = z.object({
  attemptId: objectIdSchema
});

export const saveAnswerSchema = z.object({
  questionId: objectIdSchema,

  selectedAnswer: z
    .string()
    .trim()
    .min(1, "Selected answer is required")
    .max(20, "Invalid answer")
    .transform((value) => value.toUpperCase())
});