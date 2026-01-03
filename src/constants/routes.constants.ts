/**
 * Application Routes
 * All route paths used in the application
 */

export const ROUTES = {
  // Public Routes
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",

  // Protected Routes - Dashboard
  DASHBOARD: "/dashboard",

  // Expenses
  EXPENSES: {
    LIST: "/expenses",
    CREATE: "/expenses/create",
    EDIT: (id: string) => `/expenses/${id}/edit`,
    VIEW: (id: string) => `/expenses/${id}`,
  },

  // Recurring Expenses
  RECURRING: {
    LIST: "/recurring",
    CREATE: "/recurring/create",
    EDIT: (id: string) => `/recurring/${id}/edit`,
    VIEW: (id: string) => `/recurring/${id}`,
  },

  // Categories
  CATEGORIES: {
    LIST: "/categories",
    CREATE: "/categories/create",
    EDIT: (id: string) => `/categories/${id}/edit`,
    VIEW: (id: string) => `/categories/${id}`,
  },

  // Tags
  TAGS: {
    LIST: "/tags",
    CREATE: "/tags/create",
    EDIT: (id: string) => `/tags/${id}/edit`,
  },

  // Settings
  SETTINGS: {
    PROFILE: "/settings/profile",
    PREFERENCES: "/settings/preferences",
    SECURITY: "/settings/security",
  },

  // Analytics
  ANALYTICS: "/analytics",

  // Reports
  REPORTS: "/reports",
} as const;

/**
 * Public Routes List (no authentication required)
 */
export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
] as const;

/**
 * Protected Routes List (authentication required)
 */
export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.EXPENSES.LIST,
  ROUTES.RECURRING.LIST,
  ROUTES.CATEGORIES.LIST,
  ROUTES.TAGS.LIST,
  ROUTES.ANALYTICS,
  ROUTES.REPORTS,
] as const;

/**
 * Default Redirect Routes
 */
export const DEFAULT_REDIRECTS = {
  AFTER_LOGIN: ROUTES.DASHBOARD,
  AFTER_LOGOUT: ROUTES.LOGIN,
  UNAUTHORIZED: ROUTES.LOGIN,
} as const;
