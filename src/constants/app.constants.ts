/**
 * Application-wide Constants
 * General application configuration and metadata
 */

export const APP_CONFIG = {
  NAME: process.env.NEXT_PUBLIC_APP_NAME || 'Expense Tracker',
  DESCRIPTION: process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Manage your expenses efficiently',
  VERSION: '1.0.0',
  AUTHOR: 'Expense Tracker Team',
} as const;

/**
 * Local Storage Keys
 */
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'expense_tracker_access_token',
  REFRESH_TOKEN: 'expense_tracker_refresh_token',
  USER_DATA: 'expense_tracker_user_data',
  THEME: 'expense_tracker_theme',
  SIDEBAR_STATE: 'expense_tracker_sidebar_state',
  RECENT_SEARCHES: 'expense_tracker_recent_searches',
} as const;

/**
 * Query Keys for React Query
 */
export const QUERY_KEYS = {
  // Authentication
  AUTH: {
    ME: ['auth', 'me'],
  },

  // Categories
  CATEGORIES: {
    ALL: ['categories'],
    BY_ID: (id: string) => ['categories', id],
    EXPENSES: (id: string) => ['categories', id, 'expenses'],
    STATS: (id: string) => ['categories', id, 'stats'],
    OVERVIEW: ['categories', 'overview'],
  },

  // Tags
  TAGS: {
    ALL: ['tags'],
    BY_ID: (id: string) => ['tags', id],
    EXPENSES: (id: string) => ['tags', id, 'expenses'],
  },

  // Expenses
  EXPENSES: {
    ALL: ['expenses'],
    BY_ID: (id: string) => ['expenses', id],
    SEARCH: (query: string) => ['expenses', 'search', query],
    STATS: {
      SUMMARY: ['expenses', 'stats', 'summary'],
      BY_CATEGORY: ['expenses', 'stats', 'by-category'],
      BY_TAG: ['expenses', 'stats', 'by-tag'],
      BY_MONTH: ['expenses', 'stats', 'by-month'],
      TRENDS: ['expenses', 'stats', 'trends'],
    },
  },

  // Recurring Expenses
  RECURRING: {
    ALL: ['recurring'],
    BY_ID: (id: string) => ['recurring', id],
    HISTORY: (id: string) => ['recurring', id, 'history'],
    UPCOMING: ['recurring', 'upcoming'],
  },

  // Attachments
  ATTACHMENTS: {
    BY_EXPENSE: (expenseId: string) => ['attachments', 'expense', expenseId],
    STORAGE_STATS: ['attachments', 'storage-stats'],
  },
} as const;

/**
 * Date and Time Formats
 */
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_FULL: 'MMMM dd, yyyy',
  DISPLAY_WITH_TIME: 'MMM dd, yyyy HH:mm',
  API: 'yyyy-MM-dd',
  API_WITH_TIME: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
  MONTH_YEAR: 'MMM yyyy',
  MONTH_DAY: 'MMM dd',
} as const;

/**
 * Pagination Defaults
 */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 50,
  MAX_LIMIT: 100,
  PAGE_SIZE_OPTIONS: [25, 50, 75, 100],
} as const;

/**
 * Debounce Delays (in milliseconds)
 */
export const DEBOUNCE_DELAYS = {
  SEARCH: 300,
  AUTO_SAVE: 1000,
  RESIZE: 150,
} as const;

/**
 * Animation Durations (in milliseconds)
 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

/**
 * Breakpoints (matching Tailwind CSS)
 */
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;
