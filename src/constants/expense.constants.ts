/**
 * Expense-related Constants
 * Payment methods, filters, sort options, etc.
 */

/**
 * Payment Methods
 */
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CREDIT: 'credit',
  DEBIT: 'debit',
  ONLINE: 'online',
  CHECK: 'check',
  OTHER: 'other',
} as const;

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  [PAYMENT_METHODS.CASH]: 'Cash',
  [PAYMENT_METHODS.CREDIT]: 'Credit Card',
  [PAYMENT_METHODS.DEBIT]: 'Debit Card',
  [PAYMENT_METHODS.ONLINE]: 'Online Payment',
  [PAYMENT_METHODS.CHECK]: 'Check',
  [PAYMENT_METHODS.OTHER]: 'Other',
} as const;

/**
 * Sort Options
 */
export const EXPENSE_SORT_FIELDS = {
  DATE: 'date',
  AMOUNT: 'amount',
  DESCRIPTION: 'description',
  CREATED_AT: 'createdAt',
} as const;

export const SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc',
} as const;

export const EXPENSE_SORT_OPTIONS = [
  { value: EXPENSE_SORT_FIELDS.DATE, label: 'Date' },
  { value: EXPENSE_SORT_FIELDS.AMOUNT, label: 'Amount' },
  { value: EXPENSE_SORT_FIELDS.DESCRIPTION, label: 'Description' },
  { value: EXPENSE_SORT_FIELDS.CREATED_AT, label: 'Created At' },
] as const;

/**
 * Export Formats
 */
export const EXPORT_FORMATS = {
  JSON: 'json',
  CSV: 'csv',
} as const;

export const EXPORT_FORMAT_LABELS: Record<string, string> = {
  [EXPORT_FORMATS.JSON]: 'JSON',
  [EXPORT_FORMATS.CSV]: 'CSV',
} as const;

/**
 * Validation Limits
 */
export const EXPENSE_LIMITS = {
  MIN_AMOUNT: 0.01,
  MAX_AMOUNT: 999999999.99,
  MIN_DESCRIPTION_LENGTH: 1,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_NOTES_LENGTH: 1000,
  MAX_TAGS_PER_EXPENSE: 10,
} as const;

/**
 * Default Values
 */
export const EXPENSE_DEFAULTS = {
  SORT_BY: EXPENSE_SORT_FIELDS.DATE,
  SORT_ORDER: SORT_ORDER.DESC,
  PAGE_SIZE: 50,
} as const;

/**
 * Filter Presets
 */
export const DATE_FILTER_PRESETS = {
  TODAY: 'today',
  YESTERDAY: 'yesterday',
  THIS_WEEK: 'this_week',
  LAST_WEEK: 'last_week',
  THIS_MONTH: 'this_month',
  LAST_MONTH: 'last_month',
  THIS_YEAR: 'this_year',
  CUSTOM: 'custom',
} as const;

export const DATE_FILTER_PRESET_LABELS: Record<string, string> = {
  [DATE_FILTER_PRESETS.TODAY]: 'Today',
  [DATE_FILTER_PRESETS.YESTERDAY]: 'Yesterday',
  [DATE_FILTER_PRESETS.THIS_WEEK]: 'This Week',
  [DATE_FILTER_PRESETS.LAST_WEEK]: 'Last Week',
  [DATE_FILTER_PRESETS.THIS_MONTH]: 'This Month',
  [DATE_FILTER_PRESETS.LAST_MONTH]: 'Last Month',
  [DATE_FILTER_PRESETS.THIS_YEAR]: 'This Year',
  [DATE_FILTER_PRESETS.CUSTOM]: 'Custom Range',
} as const;
