/**
 * Recurring Expense Hooks
 * Custom hooks for recurring expense operations
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { recurringService } from '@/services/recurring.service';
import { CreateRecurringExpenseData, UpdateRecurringExpenseData } from '@/types';
import { queryKeys } from '@/config/query-client.config';

/**
 * Hook to get all recurring expenses
 */
export function useRecurringExpenses(includeInactive = false) {
  return useQuery({
    queryKey: queryKeys.recurring.all(includeInactive),
    queryFn: () => recurringService.getAll(includeInactive),
  });
}

/**
 * Hook to get recurring expense by ID
 */
export function useRecurringExpense(id: string) {
  return useQuery({
    queryKey: queryKeys.recurring.detail(id),
    queryFn: () => recurringService.getById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create recurring expense
 */
export function useCreateRecurring() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRecurringExpenseData) => recurringService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] });
      toast.success('Recurring expense created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create recurring expense');
    },
  });
}

/**
 * Hook to update recurring expense
 */
export function useUpdateRecurring() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRecurringExpenseData }) =>
      recurringService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] });
      toast.success('Recurring expense updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update recurring expense');
    },
  });
}

/**
 * Hook to delete recurring expense
 */
export function useDeleteRecurring() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => recurringService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] });
      toast.success('Recurring expense deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete recurring expense');
    },
  });
}

/**
 * Hook to toggle active status
 */
export function useToggleRecurring() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => recurringService.toggleActive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] });
      toast.success('Status updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update status');
    },
  });
}
