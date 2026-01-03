/**
 * Category Types
 * Category entity and related types
 */

import { PaginatedResponse } from './api.types';

/**
 * Category Entity
 */
export interface Category {
  _id: string;
  userId?: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  type: 'system' | 'user';
  isActive: boolean;
  budget?: number;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Create Category Data
 */
export interface CreateCategoryData {
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  budget?: number;
}

/**
 * Update Category Data
 */
export interface UpdateCategoryData {
  name?: string;
  description?: string;
  color?: string;
  icon?: string;
  budget?: number;
  isActive?: boolean;
}

/**
 * Category Filter Options
 */
export interface CategoryFilterOptions {
  type?: 'system' | 'user' | 'all';
  includeInactive?: boolean;
}

/**
 * Category List Response
 */
export interface CategoryListResponse {
  categories: Category[];
  count: number;
}

/**
 * Category Statistics
 */
export interface CategoryStatistics {
  categoryId: string;
  categoryName: string;
  totalExpenses: number;
  totalAmount: number;
  averageAmount: number;
  budget?: number;
  budgetUsed?: number;
  budgetRemaining?: number;
  budgetPercentage?: number;
  isOverBudget?: boolean;
  period: string;
}

/**
 * Category Overview Item
 */
export interface CategoryOverviewItem {
  categoryId: string;
  categoryName: string;
  type: 'system' | 'user';
  expenseCount: number;
  totalAmount: number;
  budget?: number;
  budgetPercentage?: number;
  isOverBudget?: boolean;
}

/**
 * Category Overview Response
 */
export interface CategoryOverviewResponse {
  overview: CategoryOverviewItem[];
  totalCategories: number;
  totalExpenses: number;
  grandTotal: number;
}

/**
 * Category Expenses Response
 */
export interface CategoryExpensesResponse {
  expenses: unknown[]; // Will be defined in expense.types.ts
  pagination: PaginatedResponse<unknown>['pagination'];
}
