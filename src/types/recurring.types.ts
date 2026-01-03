/**
 * Recurring Expense Types
 * Recurring expense entity and related types
 */

/**
 * Recurring Frequency Type
 */
export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

/**
 * Recurring Expense Entity
 */
export interface RecurringExpense {
  _id: string;
  userId: string;
  amount: number;
  description: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: string;
  notes?: string;
  frequency: RecurringFrequency;
  startDate: string;
  endDate?: string;
  nextOccurrence: string;
  lastGenerated?: string;
  intervalCount?: number;
  dayOfMonth?: number;
  dayOfWeek?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Create Recurring Expense Data
 */
export interface CreateRecurringExpenseData {
  amount: number;
  description: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: string;
  notes?: string;
  frequency: RecurringFrequency;
  startDate: string;
  endDate?: string;
  intervalCount?: number;
  dayOfMonth?: number;
  dayOfWeek?: number;
}

/**
 * Update Recurring Expense Data
 */
export interface UpdateRecurringExpenseData {
  amount?: number;
  description?: string;
  categoryId?: string;
  tags?: string[];
  paymentMethod?: string;
  notes?: string;
  frequency?: RecurringFrequency;
  startDate?: string;
  endDate?: string;
  intervalCount?: number;
  dayOfMonth?: number;
  dayOfWeek?: number;
}

/**
 * Recurring Expense Filter Options
 */
export interface RecurringExpenseFilterOptions {
  includeInactive?: boolean;
}

/**
 * Recurring Expense List Response
 */
export interface RecurringExpenseListResponse {
  recurringExpenses: RecurringExpense[];
  count: number;
}

/**
 * Generate Expense Request
 */
export interface GenerateExpenseRequest {
  date?: string;
}

/**
 * Generate Expense Response
 */
export interface GenerateExpenseResponse {
  expense: unknown; // Expense type
  recurringExpense: {
    _id: string;
    nextOccurrence: string;
    lastGenerated: string;
  };
}

/**
 * Recurring Expense History Response
 */
export interface RecurringExpenseHistoryResponse {
  recurringExpense: {
    _id: string;
    description: string;
  };
  generatedExpenses: unknown[]; // Expense type
  count: number;
}

/**
 * Upcoming Recurring Expense Item
 */
export interface UpcomingRecurringExpenseItem {
  _id: string;
  amount: number;
  description: string;
  nextOccurrence: string;
  daysUntil: number;
  frequency: RecurringFrequency;
}

/**
 * Upcoming Recurring Expenses Response
 */
export interface UpcomingRecurringExpensesResponse {
  upcoming: UpcomingRecurringExpenseItem[];
  count: number;
  totalAmount: number;
}
