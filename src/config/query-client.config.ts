/**
 * React Query Configuration
 * Default options for TanStack React Query
 */

import { QueryClient } from '@tanstack/react-query';

/**
 * Create and configure Query Client
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time: 5 minutes
      staleTime: 1000 * 60 * 5,
      // Cache time: 10 minutes
      gcTime: 1000 * 60 * 10,
      // Retry failed requests 3 times
      retry: 3,
      // Don't refetch on window focus (can be annoying during development)
      refetchOnWindowFocus: false,
      // Refetch on reconnect
      refetchOnReconnect: true,
      // Refetch on mount if data is stale
      refetchOnMount: true,
    },
    mutations: {
      // Retry mutations once
      retry: 1,
    },
  },
});

/**
 * Query key factory
 * Consistent query keys across the application
 */
export const queryKeys = {
  // Auth
  auth: {
    me: ['auth', 'me'] as const,
  },

  // Expenses
  expenses: {
    all: (filters?: Record<string, unknown>) => ['expenses', filters] as const,
    detail: (id: string) => ['expenses', id] as const,
    stats: {
      summary: (filters?: Record<string, unknown>) => ['expenses', 'stats', 'summary', filters] as const,
      byCategory: (filters?: Record<string, unknown>) => ['expenses', 'stats', 'category', filters] as const,
      byTag: (filters?: Record<string, unknown>) => ['expenses', 'stats', 'tag', filters] as const,
      byMonth: (year?: number) => ['expenses', 'stats', 'month', year] as const,
      trends: (period?: string) => ['expenses', 'stats', 'trends', period] as const,
    },
  },

  // Categories
  categories: {
    all: (type?: string) => ['categories', type] as const,
    detail: (id: string) => ['categories', id] as const,
    stats: (id: string) => ['categories', id, 'stats'] as const,
    overview: ['categories', 'overview'] as const,
  },

  // Tags
  tags: {
    all: ['tags'] as const,
    detail: (id: string) => ['tags', id] as const,
  },

  // Recurring
  recurring: {
    all: (includeInactive?: boolean) => ['recurring', includeInactive] as const,
    detail: (id: string) => ['recurring', id] as const,
    upcoming: (days?: number) => ['recurring', 'upcoming', days] as const,
    history: (id: string) => ['recurring', id, 'history'] as const,
  },

  // Attachments
  attachments: {
    byExpense: (expenseId: string) => ['attachments', 'expense', expenseId] as const,
    storageStats: ['attachments', 'storage-stats'] as const,
  },
};
