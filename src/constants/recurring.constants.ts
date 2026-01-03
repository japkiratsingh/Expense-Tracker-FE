/**
 * Recurring Expense Constants
 * Frequencies, intervals, scheduling options
 */

/**
 * Recurring Frequencies
 */
export const RECURRING_FREQUENCIES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
} as const;

export const RECURRING_FREQUENCY_LABELS: Record<string, string> = {
  [RECURRING_FREQUENCIES.DAILY]: 'Daily',
  [RECURRING_FREQUENCIES.WEEKLY]: 'Weekly',
  [RECURRING_FREQUENCIES.MONTHLY]: 'Monthly',
  [RECURRING_FREQUENCIES.YEARLY]: 'Yearly',
} as const;

/**
 * Days of Week (0 = Sunday)
 */
export const DAYS_OF_WEEK = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
} as const;

export const DAY_OF_WEEK_LABELS: Record<number, string> = {
  [DAYS_OF_WEEK.SUNDAY]: 'Sunday',
  [DAYS_OF_WEEK.MONDAY]: 'Monday',
  [DAYS_OF_WEEK.TUESDAY]: 'Tuesday',
  [DAYS_OF_WEEK.WEDNESDAY]: 'Wednesday',
  [DAYS_OF_WEEK.THURSDAY]: 'Thursday',
  [DAYS_OF_WEEK.FRIDAY]: 'Friday',
  [DAYS_OF_WEEK.SATURDAY]: 'Saturday',
} as const;

export const DAY_OF_WEEK_SHORT_LABELS: Record<number, string> = {
  [DAYS_OF_WEEK.SUNDAY]: 'Sun',
  [DAYS_OF_WEEK.MONDAY]: 'Mon',
  [DAYS_OF_WEEK.TUESDAY]: 'Tue',
  [DAYS_OF_WEEK.WEDNESDAY]: 'Wed',
  [DAYS_OF_WEEK.THURSDAY]: 'Thu',
  [DAYS_OF_WEEK.FRIDAY]: 'Fri',
  [DAYS_OF_WEEK.SATURDAY]: 'Sat',
} as const;

/**
 * Validation Limits
 */
export const RECURRING_LIMITS = {
  MIN_INTERVAL_COUNT: 1,
  MAX_INTERVAL_COUNT: 365,
  MIN_DAY_OF_MONTH: 1,
  MAX_DAY_OF_MONTH: 31,
  MIN_DAY_OF_WEEK: 0,
  MAX_DAY_OF_WEEK: 6,
} as const;

/**
 * Upcoming Days Options
 */
export const UPCOMING_DAYS_OPTIONS = [
  { value: 7, label: 'Next 7 Days' },
  { value: 14, label: 'Next 2 Weeks' },
  { value: 30, label: 'Next 30 Days' },
  { value: 60, label: 'Next 2 Months' },
  { value: 90, label: 'Next 3 Months' },
] as const;

export const DEFAULT_UPCOMING_DAYS = 30;
