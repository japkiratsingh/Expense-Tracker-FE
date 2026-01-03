/**
 * Authentication Validation Schemas
 * Zod schemas for login and registration forms
 */

import { z } from 'zod';
import { AUTH_VALIDATION_MESSAGES, PASSWORD_RULES, EMAIL_REGEX } from '@/constants';

/**
 * Login Schema
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.EMAIL_REQUIRED)
    .regex(EMAIL_REGEX, AUTH_VALIDATION_MESSAGES.EMAIL_INVALID),
  password: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.PASSWORD_REQUIRED)
    .min(PASSWORD_RULES.MIN_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_MIN_LENGTH),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Register Schema
 */
export const registerSchema = z.object({
  email: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.EMAIL_REQUIRED)
    .regex(EMAIL_REGEX, AUTH_VALIDATION_MESSAGES.EMAIL_INVALID),
  password: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.PASSWORD_REQUIRED)
    .min(PASSWORD_RULES.MIN_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_MIN_LENGTH),
  firstName: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.FIRST_NAME_REQUIRED)
    .max(50, AUTH_VALIDATION_MESSAGES.FIRST_NAME_MAX_LENGTH),
  lastName: z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED)
    .max(50, AUTH_VALIDATION_MESSAGES.LAST_NAME_MAX_LENGTH),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
