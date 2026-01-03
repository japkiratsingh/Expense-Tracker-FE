/**
 * Expense Service
 * Handles all expense-related API calls
 */

import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';
import {
  Expense,
  ExpenseFilters,
  CreateExpenseData,
  UpdateExpenseData,
  ExpenseStats,
  CategoryStats,
  MonthlyStats,
  PaginatedResponse,
} from '@/types';
import { allMockExpensesWithRelations, filterExpensesWithRelations } from '@/mocks';

const ENABLE_MOCK = API_CONFIG.ENABLE_MOCK;

export const expenseService = {
  /**
   * Get all expenses with filters
   */
  async getAll(filters?: ExpenseFilters): Promise<PaginatedResponse<Expense>> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const filtered = filterExpensesWithRelations(allMockExpensesWithRelations, filters);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;

      return {
        items: filtered.slice(startIndex, endIndex) as unknown as Expense[],
        pagination: {
          currentPage: page,
          itemsPerPage: limit,
          totalItems: filtered.length,
          totalPages: Math.ceil(filtered.length / limit),
          hasNextPage: endIndex < filtered.length,
          hasPrevPage: page > 1,
        },
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.EXPENSES.LIST, { params: filters });
    return response.data;
  },

  /**
   * Get expense by ID
   */
  async getById(id: string): Promise<Expense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const expense = allMockExpensesWithRelations.find((e) => e._id === id);
      if (!expense) throw new Error('Expense not found');
      return expense as unknown as Expense;
    }

    const response = await apiClient.get(API_ENDPOINTS.EXPENSES.DETAIL(id));
    return response.data.data;
  },

  /**
   * Create new expense
   */
  async create(data: CreateExpenseData): Promise<Expense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const newExpense: Expense = {
        _id: `exp-${Date.now()}`,
        userId: 'user-001',
        amount: data.amount,
        description: data.description,
        date: data.date || new Date().toISOString().split('T')[0],
        categoryId: data.categoryId,
        tags: data.tags,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return newExpense;
    }

    const response = await apiClient.post(API_ENDPOINTS.EXPENSES.CREATE, data);
    return response.data.data;
  },

  /**
   * Update expense
   */
  async update(id: string, data: UpdateExpenseData): Promise<Expense> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const expense = allMockExpensesWithRelations.find((e) => e._id === id);
      if (!expense) throw new Error('Expense not found');
      return { ...expense, ...data, updatedAt: new Date().toISOString() } as Expense;
    }

    const response = await apiClient.put(API_ENDPOINTS.EXPENSES.UPDATE(id), data);
    return response.data.data;
  },

  /**
   * Delete expense
   */
  async delete(id: string): Promise<void> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return;
    }

    await apiClient.delete(API_ENDPOINTS.EXPENSES.DELETE(id));
  },

  /**
   * Get expense statistics
   */
  async getStats(filters?: ExpenseFilters): Promise<ExpenseStats> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const filtered = filterExpensesWithRelations(allMockExpensesWithRelations, filters);
      const total = filtered.reduce((sum, e) => sum + e.amount, 0);

      return {
        totalExpenses: filtered.length,
        totalAmount: total,
        averageAmount: filtered.length > 0 ? total / filtered.length : 0,
        currentMonthTotal: total,
        previousMonthTotal: total * 0.85,
        percentageChange: 15,
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.EXPENSES.STATS.SUMMARY, { params: filters });
    return response.data.data;
  },

  /**
   * Get category statistics
   */
  async getCategoryStats(filters?: ExpenseFilters): Promise<CategoryStats[]> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const filtered = filterExpensesWithRelations(allMockExpensesWithRelations, filters);
      const categoryMap = new Map<string, { total: number; count: number; name: string }>();

      filtered.forEach((expense) => {
        const categoryId = expense.category?._id || 'unknown';
        const categoryName = expense.category?.name || 'Unknown';
        const existing = categoryMap.get(categoryId) || {
          total: 0,
          count: 0,
          name: categoryName,
        };
        categoryMap.set(categoryId, {
          total: existing.total + expense.amount,
          count: existing.count + 1,
          name: categoryName,
        });
      });

      return Array.from(categoryMap.entries()).map(([id, data]) => ({
        categoryId: id,
        categoryName: data.name,
        totalAmount: data.total,
        expenseCount: data.count,
        percentage: (data.total / filtered.reduce((sum, e) => sum + e.amount, 0)) * 100,
      }));
    }

    const response = await apiClient.get(API_ENDPOINTS.EXPENSES.STATS.BY_CATEGORY, { params: filters });
    return response.data.data;
  },

  /**
   * Get monthly statistics
   */
  async getMonthlyStats(year?: number): Promise<MonthlyStats[]> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];

      return months.map((month, index) => ({
        month,
        monthNumber: index + 1,
        year: year || new Date().getFullYear(),
        totalAmount: Math.random() * 5000 + 1000,
        expenseCount: Math.floor(Math.random() * 50) + 10,
      }));
    }

    const response = await apiClient.get(API_ENDPOINTS.EXPENSES.STATS.BY_MONTH, {
      params: { year },
    });
    return response.data.data;
  },
};
