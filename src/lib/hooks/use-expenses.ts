/**
 * Expense Hooks
 * Custom hooks for expense operations
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { expenseService } from '@/services/expense.service';
import { ExpenseFilters, CreateExpenseData, UpdateExpenseData } from '@/types';
import { queryKeys } from '@/config/query-client.config';

/**
 * Hook to get all expenses
 */
export function useExpenses(filters?: ExpenseFilters) {
  return useQuery({
    queryKey: queryKeys.expenses.all(filters as Record<string, unknown>),
    queryFn: () => expenseService.getAll(filters),
  });
}

/**
 * Hook to get expense by ID
 */
export function useExpense(id: string) {
  return useQuery({
    queryKey: queryKeys.expenses.detail(id),
    queryFn: () => expenseService.getById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create expense
 */
export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateExpenseData) => expenseService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast.success('Expense created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create expense');
    },
  });
}

/**
 * Hook to update expense
 */
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExpenseData }) =>
      expenseService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast.success('Expense updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update expense');
    },
  });
}

/**
 * Hook to delete expense
 */
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => expenseService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast.success('Expense deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete expense');
    },
  });
}

/**
 * Hook to get expense statistics
 */
export function useExpenseStats(filters?: ExpenseFilters) {
  return useQuery({
    queryKey: queryKeys.expenses.stats.summary(filters as Record<string, unknown>),
    queryFn: () => expenseService.getStats(filters),
  });
}

/**
 * Hook to get category statistics
 */
export function useCategoryStats(filters?: ExpenseFilters) {
  return useQuery({
    queryKey: queryKeys.expenses.stats.byCategory(filters as Record<string, unknown>),
    queryFn: () => expenseService.getCategoryStats(filters),
  });
}

/**
 * Hook to get monthly statistics
 */
export function useMonthlyStats(year?: number) {
  return useQuery({
    queryKey: queryKeys.expenses.stats.byMonth(year),
    queryFn: () => expenseService.getMonthlyStats(year),
  });
}
