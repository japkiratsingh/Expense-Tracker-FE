/**
 * Validation Constants
 * Error messages and validation rules
 */

/**
 * Authentication Validation Messages
 */
export const AUTH_VALIDATION_MESSAGES = {
  EMAIL_REQUIRED: 'Email is required',
  EMAIL_INVALID: 'Please provide a valid email address',
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
  FIRST_NAME_REQUIRED: 'First name is required',
  FIRST_NAME_MAX_LENGTH: 'First name must not exceed 50 characters',
  LAST_NAME_REQUIRED: 'Last name is required',
  LAST_NAME_MAX_LENGTH: 'Last name must not exceed 50 characters',
  PASSWORDS_MUST_MATCH: 'Passwords must match',
} as const;

/**
 * Expense Validation Messages
 */
export const EXPENSE_VALIDATION_MESSAGES = {
  AMOUNT_REQUIRED: 'Amount is required',
  AMOUNT_MIN: 'Amount must be at least 0.01',
  AMOUNT_MAX: 'Amount must not exceed 999,999,999.99',
  DESCRIPTION_REQUIRED: 'Description is required',
  DESCRIPTION_MIN_LENGTH: 'Description must be at least 1 character',
  DESCRIPTION_MAX_LENGTH: 'Description must not exceed 500 characters',
  DATE_REQUIRED: 'Date is required',
  DATE_INVALID: 'Please provide a valid date',
  NOTES_MAX_LENGTH: 'Notes must not exceed 1000 characters',
  PAYMENT_METHOD_INVALID: 'Invalid payment method',
} as const;

/**
 * Category Validation Messages
 */
export const CATEGORY_VALIDATION_MESSAGES = {
  NAME_REQUIRED: 'Category name is required',
  NAME_MIN_LENGTH: 'Category name must be at least 2 characters',
  NAME_MAX_LENGTH: 'Category name must not exceed 50 characters',
  DESCRIPTION_MAX_LENGTH: 'Description must not exceed 200 characters',
  COLOR_INVALID: 'Please provide a valid hex color',
  BUDGET_MIN: 'Budget must be at least 0',
  BUDGET_MAX: 'Budget must not exceed 999,999,999.99',
} as const;

/**
 * Tag Validation Messages
 */
export const TAG_VALIDATION_MESSAGES = {
  NAME_REQUIRED: 'Tag name is required',
  NAME_MIN_LENGTH: 'Tag name must be at least 1 character',
  NAME_MAX_LENGTH: 'Tag name must not exceed 30 characters',
  COLOR_INVALID: 'Please provide a valid hex color',
  MAX_TAGS_REACHED: 'Maximum of 100 tags allowed per user',
} as const;

/**
 * Recurring Expense Validation Messages
 */
export const RECURRING_VALIDATION_MESSAGES = {
  FREQUENCY_REQUIRED: 'Frequency is required',
  FREQUENCY_INVALID: 'Invalid frequency',
  START_DATE_REQUIRED: 'Start date is required',
  END_DATE_INVALID: 'End date must be after start date',
  INTERVAL_COUNT_MIN: 'Interval count must be at least 1',
  INTERVAL_COUNT_MAX: 'Interval count must not exceed 365',
  DAY_OF_MONTH_INVALID: 'Day of month must be between 1 and 31',
  DAY_OF_WEEK_INVALID: 'Day of week must be between 0 and 6',
} as const;

/**
 * Attachment Validation Messages
 */
export const ATTACHMENT_VALIDATION_MESSAGES = {
  FILE_REQUIRED: 'Please select a file',
  FILE_TYPE_INVALID: 'Invalid file type',
  FILE_SIZE_TOO_LARGE: 'File size exceeds maximum limit',
  MAX_FILES_EXCEEDED: 'Maximum of 10 files per expense',
} as const;

/**
 * General Validation Messages
 */
export const GENERAL_VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID: 'Invalid value',
  MIN_LENGTH: (min: number) => `Must be at least ${min} characters`,
  MAX_LENGTH: (max: number) => `Must not exceed ${max} characters`,
  MIN_VALUE: (min: number) => `Must be at least ${min}`,
  MAX_VALUE: (max: number) => `Must not exceed ${max}`,
} as const;

/**
 * Password Validation Rules
 */
export const PASSWORD_RULES = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 128,
  REQUIRE_UPPERCASE: false,
  REQUIRE_LOWERCASE: false,
  REQUIRE_NUMBER: false,
  REQUIRE_SPECIAL_CHAR: false,
} as const;

/**
 * Email Validation Regex
 */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Hex Color Validation Regex
 */
export const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
