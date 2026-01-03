/**
 * Expense Types
 * Expense entity and related types
 */

import { PaginationParams, SortParams, DateRangeFilter, AmountRangeFilter } from './api.types';

import { Category } from './category.types';
import { Tag } from './tag.types';

/**
 * Payment Method Type
 */
export type PaymentMethod = 'cash' | 'credit' | 'debit' | 'online' | 'check' | 'other';

/**
 * Expense Entity
 */
export interface Expense {
  _id: string;
  userId: string;
  amount: number;
  description: string;
  date: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: PaymentMethod;
  notes?: string;
  attachments?: string[];
  recurringExpenseId?: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Expense with Populated Relations
 * Used for display purposes with full category and tag data
 */
export interface ExpenseWithRelations extends Omit<Expense, 'categoryId' | 'tags'> {
  category: Category;
  tags: Tag[];
}

/**
 * Create Expense Data
 */
export interface CreateExpenseData {
  amount: number;
  description: string;
  date?: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: PaymentMethod;
  notes?: string;
}

/**
 * Update Expense Data
 */
export interface UpdateExpenseData {
  amount?: number;
  description?: string;
  date?: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: PaymentMethod;
  notes?: string;
}

/**
 * Expense Filter Options
 */
export interface ExpenseFilterOptions
  extends PaginationParams,
    SortParams,
    DateRangeFilter,
    AmountRangeFilter {
  categoryId?: string;
  tags?: string[];
  paymentMethod?: PaymentMethod;
  search?: string;
}

/**
 * Expense Filters (alias for ExpenseFilterOptions)
 */
export type ExpenseFilters = ExpenseFilterOptions;

/**
 * Expense List Response
 */
export interface ExpenseListResponse {
  expenses: Expense[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

/**
 * Expense Search Options
 */
export interface ExpenseSearchOptions extends ExpenseFilterOptions {
  q?: string;
}

/**
 * Expense Summary Statistics
 */
export interface ExpenseSummaryStatistics {
  totalExpenses: number;
  totalAmount: number;
  averageExpense: number;
  highestExpense: number;
  lowestExpense: number;
  period?: {
    startDate?: string;
    endDate?: string;
  };
}

/**
 * Category Statistics Item
 */
export interface CategoryStatisticsItem {
  categoryId: string;
  categoryName: string;
  count: number;
  totalAmount: number;
  percentage: number;
  averageAmount: number;
}

/**
 * Category Statistics Response
 */
export interface CategoryStatisticsResponse {
  categories: CategoryStatisticsItem[];
  totalAmount: number;
  totalCount: number;
}

/**
 * Tag Statistics Response
 */
export interface TagStatisticsResponse {
  tags: Array<{
    tagId: string;
    tagName: string;
    count: number;
    totalAmount: number;
    percentage: number;
    averageAmount: number;
  }>;
  totalAmount: number;
  totalCount: number;
}

/**
 * Monthly Statistics Item
 */
export interface MonthlyStatisticsItem {
  month: string;
  monthName: string;
  count: number;
  totalAmount: number;
  averageAmount: number;
}

/**
 * Monthly Statistics Response
 */
export interface MonthlyStatisticsResponse {
  months: MonthlyStatisticsItem[];
  totalAmount: number;
  totalCount: number;
  period: string;
}

/**
 * Spending Trend Item
 */
export interface SpendingTrendItem {
  period: string;
  periodLabel: string;
  totalAmount: number;
  count: number;
  averageAmount: number;
  trend: 'up' | 'down' | 'stable';
  percentageChange: number;
}

/**
 * Spending Trends Response
 */
export interface SpendingTrendsResponse {
  trends: SpendingTrendItem[];
  overallTrend: 'up' | 'down' | 'stable';
  averageMonthlySpending: number;
}

/**
 * Export Format Type
 */
export type ExportFormat = 'json' | 'csv';

/**
 * Export Request Data
 */
export interface ExportRequestData extends DateRangeFilter {
  format: ExportFormat;
}

/**
 * Export Response (JSON)
 */
export interface ExportResponseJson {
  format: 'json';
  count: number;
  expenses: Expense[];
}

/**
 * Import Request Data
 */
export interface ImportRequestData {
  expenses: CreateExpenseData[];
}

/**
 * Import Response
 */
export interface ImportResponse {
  imported: number;
  failed: number;
  errors: Array<{
    index: number;
    expense: CreateExpenseData;
    errors: Array<{
      field: string;
      message: string;
    }>;
  }>;
  expenses: Expense[];
}

/**
 * Expense Statistics
 */
export interface ExpenseStats {
  totalExpenses: number;
  totalAmount: number;
  averageAmount: number;
  currentMonthTotal: number;
  previousMonthTotal: number;
  percentageChange: number;
}

/**
 * Category Statistics
 */
export interface CategoryStats {
  categoryId: string;
  categoryName: string;
  totalAmount: number;
  expenseCount: number;
  percentage: number;
}

/**
 * Monthly Statistics
 */
export interface MonthlyStats {
  month: string;
  monthNumber: number;
  year: number;
  totalAmount: number;
  expenseCount: number;
}
