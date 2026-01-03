/**
 * API Configuration Constants
 * All API-related configuration values
 */

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  TIMEOUT: 30000, // 30 seconds
  ENABLE_MOCK: process.env.NEXT_PUBLIC_ENABLE_MOCK_API === 'true',
} as const;

/**
 * API Endpoints
 * All API endpoint paths
 */
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },

  // Categories
  CATEGORIES: {
    BASE: '/categories',
    LIST: '/categories',
    BY_ID: (id: string) => `/categories/${id}`,
    DETAIL: (id: string) => `/categories/${id}`,
    CREATE: '/categories',
    UPDATE: (id: string) => `/categories/${id}`,
    DELETE: (id: string) => `/categories/${id}`,
    EXPENSES: (id: string) => `/categories/${id}/expenses`,
    STATS: (id: string) => `/categories/${id}/stats`,
    OVERVIEW: '/categories/overview',
  },

  // Tags
  TAGS: {
    BASE: '/tags',
    LIST: '/tags',
    BY_ID: (id: string) => `/tags/${id}`,
    DETAIL: (id: string) => `/tags/${id}`,
    CREATE: '/tags',
    UPDATE: (id: string) => `/tags/${id}`,
    DELETE: (id: string) => `/tags/${id}`,
    EXPENSES: (id: string) => `/tags/${id}/expenses`,
    MERGE: (id: string) => `/tags/${id}/merge`,
  },

  // Expenses
  EXPENSES: {
    BASE: '/expenses',
    LIST: '/expenses',
    BY_ID: (id: string) => `/expenses/${id}`,
    DETAIL: (id: string) => `/expenses/${id}`,
    CREATE: '/expenses',
    UPDATE: (id: string) => `/expenses/${id}`,
    DELETE: (id: string) => `/expenses/${id}`,
    SEARCH: '/expenses/search',
    EXPORT: '/expenses/export',
    IMPORT: '/expenses/import',
    STATS: {
      SUMMARY: '/expenses/stats/summary',
      BY_CATEGORY: '/expenses/stats/by-category',
      BY_TAG: '/expenses/stats/by-tag',
      BY_MONTH: '/expenses/stats/by-month',
      TRENDS: '/expenses/stats/trends',
    },
  },

  // Recurring Expenses
  RECURRING: {
    BASE: '/recurring',
    LIST: '/recurring',
    BY_ID: (id: string) => `/recurring/${id}`,
    DETAIL: (id: string) => `/recurring/${id}`,
    CREATE: '/recurring',
    UPDATE: (id: string) => `/recurring/${id}`,
    DELETE: (id: string) => `/recurring/${id}`,
    TOGGLE_ACTIVE: (id: string) => `/recurring/${id}/toggle-active`,
    PAUSE: (id: string) => `/recurring/${id}/pause`,
    RESUME: (id: string) => `/recurring/${id}/resume`,
    GENERATE: (id: string) => `/recurring/${id}/generate`,
    HISTORY: (id: string) => `/recurring/${id}/history`,
    UPCOMING: '/recurring/upcoming',
  },

  // Attachments
  ATTACHMENTS: {
    BY_EXPENSE: (expenseId: string) => `/attachments/expenses/${expenseId}`,
    BY_ID: (id: string) => `/attachments/${id}`,
    DOWNLOAD: (id: string) => `/attachments/${id}/download`,
    THUMBNAIL: (id: string) => `/attachments/${id}/thumbnail`,
    STORAGE_STATS: '/attachments/storage-stats',
  },
} as const;

/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

/**
 * API Request Headers
 */
export const API_HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
} as const;

/**
 * Content Types
 */
export const CONTENT_TYPES = {
  JSON: 'application/json',
  FORM_DATA: 'multipart/form-data',
  URL_ENCODED: 'application/x-www-form-urlencoded',
} as const;
