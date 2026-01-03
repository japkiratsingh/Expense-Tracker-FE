/**
 * Expense Validation Schemas
 */

import { z } from 'zod';

export const expenseSchema = z.object({
  amount: z.coerce
    .number()
    .positive('Amount must be positive')
    .max(1000000, 'Amount must be less than 1,000,000'),
  description: z.string().min(1, 'Description is required'),
  categoryId: z.string().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(['cash', 'credit', 'debit', 'online', 'check', 'other']).optional(),
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;
