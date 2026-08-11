import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid ID format"
  );

export const candidateIdParamSchema = z.object({
  candidateId: objectIdSchema
});

export const updateCandidateStatusSchema = z.object({
  isActive: z.boolean()
});