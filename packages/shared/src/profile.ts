import { z } from "zod";
import { roleSchema } from "./roles";

/** Somali mobile numbers in E.164 form, e.g. +252611234567. */
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+252\d{8,9}$/, "Phone must look like +252611234567");

export const profileSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string().trim().min(2).max(80),
  phone: phoneSchema.nullable(),
  role: roleSchema,
  avatarUrl: z.string().url().nullable(),
  createdAt: z.string().datetime({ offset: true }),
});
export type Profile = z.infer<typeof profileSchema>;

export const updateProfileSchema = profileSchema
  .pick({ fullName: true, phone: true })
  .partial()
  .strict()
  .refine((v) => Object.keys(v).length > 0, "Provide at least one field");
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
