import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid ID format"
  );

const instructionsSchema = z
  .array(
    z
      .string()
      .trim()
      .min(1, "Instruction cannot be empty")
      .max(1000, "Instruction cannot exceed 1000 characters")
  )
  .default([]);

export const createExamSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Exam title must be at least 3 characters")
      .max(200, "Exam title cannot exceed 200 characters"),

    description: z
      .string()
      .trim()
      .max(
        1000,
        "Description cannot exceed 1000 characters"
      )
      .optional()
      .default(""),

    duration: z
      .number()
      .int()
      .min(1, "Duration must be at least 1 minute"),

    totalMarks: z
      .number()
      .positive("Total marks must be greater than 0"),

    passingMarks: z
      .number()
      .nonnegative("Passing marks cannot be negative"),

    instructions: instructionsSchema,

    status: z
      .enum(["DRAFT", "PUBLISHED", "CLOSED"])
      .default("DRAFT")
  })
  .refine(
    (data) => data.passingMarks <= data.totalMarks,
    {
      message:
        "Passing marks cannot exceed total marks",
      path: ["passingMarks"]
    }
  );

export const updateExamSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Exam title must be at least 3 characters")
      .max(200, "Exam title cannot exceed 200 characters")
      .optional(),

    description: z
      .string()
      .trim()
      .max(
        1000,
        "Description cannot exceed 1000 characters"
      )
      .optional(),

    duration: z
      .number()
      .int()
      .min(1, "Duration must be at least 1 minute")
      .optional(),

    totalMarks: z
      .number()
      .positive("Total marks must be greater than 0")
      .optional(),

    passingMarks: z
      .number()
      .nonnegative("Passing marks cannot be negative")
      .optional(),

    instructions: instructionsSchema.optional(),

    status: z
      .enum(["DRAFT", "PUBLISHED", "CLOSED"])
      .optional()
  })
  .refine(
    (data) => {
      if (
        data.passingMarks !== undefined &&
        data.totalMarks !== undefined
      ) {
        return data.passingMarks <= data.totalMarks;
      }

      return true;
    },
    {
      message:
        "Passing marks cannot exceed total marks",
      path: ["passingMarks"]
    }
  );

export const questionParamSchema = z.object({
  examId: objectIdSchema
});

export const questionIdParamSchema = z.object({
  examId: objectIdSchema,
  questionId: objectIdSchema
});

const optionSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Option text is required")
    .max(500, "Option cannot exceed 500 characters"),

  value: z
    .string()
    .trim()
    .min(1, "Option value is required")
    .max(10, "Option value cannot exceed 10 characters")
    .transform((value) => value.toUpperCase())
});

export const createQuestionSchema = z
  .object({
    question: z
      .string()
      .trim()
      .min(1, "Question is required")
      .max(
        2000,
        "Question cannot exceed 2000 characters"
      ),

    options: z
      .array(optionSchema)
      .min(2, "At least 2 options are required")
      .max(10, "Maximum 10 options are allowed"),

    correctAnswer: z
      .string()
      .trim()
      .min(1, "Correct answer is required")
      .transform((value) => value.toUpperCase()),

    marks: z
      .number()
      .positive("Marks must be greater than 0"),

    explanation: z
      .string()
      .trim()
      .max(
        2000,
        "Explanation cannot exceed 2000 characters"
      )
      .optional()
      .default(""),

    order: z
      .number()
      .int()
      .min(1, "Question order must be at least 1")
  })
  .superRefine((data, ctx) => {
    const values = data.options.map(
      (option) => option.value
    );

    const uniqueValues = new Set(values);

    if (uniqueValues.size !== values.length) {
      ctx.addIssue({
        code: "custom",
        path: ["options"],
        message: "Option values must be unique"
      });
    }

    if (!values.includes(data.correctAnswer)) {
      ctx.addIssue({
        code: "custom",
        path: ["correctAnswer"],
        message:
          "Correct answer must match one of the option values"
      });
    }
  });

export const updateQuestionSchema = z
  .object({
    question: z
      .string()
      .trim()
      .min(1, "Question is required")
      .max(
        2000,
        "Question cannot exceed 2000 characters"
      )
      .optional(),

    options: z
      .array(optionSchema)
      .min(2, "At least 2 options are required")
      .max(10, "Maximum 10 options are allowed")
      .optional(),

    correctAnswer: z
      .string()
      .trim()
      .min(1, "Correct answer is required")
      .transform((value) => value.toUpperCase())
      .optional(),

    marks: z
      .number()
      .positive("Marks must be greater than 0")
      .optional(),

    explanation: z
      .string()
      .trim()
      .max(
        2000,
        "Explanation cannot exceed 2000 characters"
      )
      .optional(),

    order: z
      .number()
      .int()
      .min(1, "Question order must be at least 1")
      .optional()
  })
  .superRefine((data, ctx) => {
    if (data.options) {
      const values = data.options.map(
        (option) => option.value
      );

      const uniqueValues = new Set(values);

      if (uniqueValues.size !== values.length) {
        ctx.addIssue({
          code: "custom",
          path: ["options"],
          message: "Option values must be unique"
        });
      }

      if (
        data.correctAnswer &&
        !values.includes(data.correctAnswer)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["correctAnswer"],
          message:
            "Correct answer must match one of the option values"
        });
      }
    }
  });