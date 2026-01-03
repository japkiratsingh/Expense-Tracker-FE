/**
 * Recurring Expense Service
 * Handles all recurring expense-related API calls
 */

import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';
import {
  RecurringExpense,
  CreateRecurringExpenseData,
  UpdateRecurringExpenseData,
  PaginatedResponse,
} from '@/types';
import { mockRecurringExpenses } from '@/mocks';

const ENABLE_MOCK = API_CONFIG.ENABLE_MOCK;

export const recurringService = {
  /**
   * Get all recurring expenses
   */
  async getAll(includeInactive = false): Promise<PaginatedResponse<RecurringExpense>> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const filtered = includeInactive
        ? mockRecurringExpenses
        : mockRecurringExpenses.filter((r) => r.isActive);

      return {
        items: filtered,
        pagination: {
          currentPage: 1,
          itemsPerPage: 50,
          totalItems: filtered.length,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false,
        },
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.RECURRING.LIST, {
      params: { includeInactive },
    });
    return response.data;
  },

  /**
   * Get recurring expense by ID
   */
  async getById(id: string): Promise<RecurringExpense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const recurring = mockRecurringExpenses.find((r) => r._id === id);
      if (!recurring) throw new Error('Recurring expense not found');
      return recurring;
    }

    const response = await apiClient.get(API_ENDPOINTS.RECURRING.DETAIL(id));
    return response.data.data;
  },

  /**
   * Create new recurring expense
   */
  async create(data: CreateRecurringExpenseData): Promise<RecurringExpense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const newRecurring: RecurringExpense = {
        _id: `rec-${Date.now()}`,
        userId: 'user-001',
        amount: data.amount,
        description: data.description,
        categoryId: data.categoryId,
        tags: data.tags,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
        frequency: data.frequency,
        startDate: data.startDate,
        endDate: data.endDate,
        nextOccurrence: data.startDate,
        intervalCount: data.intervalCount,
        dayOfMonth: data.dayOfMonth,
        dayOfWeek: data.dayOfWeek,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return newRecurring;
    }

    const response = await apiClient.post(API_ENDPOINTS.RECURRING.CREATE, data);
    return response.data.data;
  },

  /**
   * Update recurring expense
   */
  async update(id: string, data: UpdateRecurringExpenseData): Promise<RecurringExpense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const recurring = mockRecurringExpenses.find((r) => r._id === id);
      if (!recurring) throw new Error('Recurring expense not found');
      return { ...recurring, ...data, updatedAt: new Date().toISOString() };
    }

    const response = await apiClient.put(API_ENDPOINTS.RECURRING.UPDATE(id), data);
    return response.data.data;
  },

  /**
   * Delete recurring expense
   */
  async delete(id: string): Promise<void> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return;
    }

    await apiClient.delete(API_ENDPOINTS.RECURRING.DELETE(id));
  },

  /**
   * Toggle active status
   */
  async toggleActive(id: string): Promise<RecurringExpense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const recurring = mockRecurringExpenses.find((r) => r._id === id);
      if (!recurring) throw new Error('Recurring expense not found');
      return { ...recurring, isActive: !recurring.isActive };
    }

    const response = await apiClient.patch(API_ENDPOINTS.RECURRING.TOGGLE_ACTIVE(id));
    return response.data.data;
  },
};
