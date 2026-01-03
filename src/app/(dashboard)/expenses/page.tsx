'use client';

/**
 * Expenses List Page
 */

import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExpenseList } from '@/components/expenses/expense-list';
import { ExpenseFilters } from '@/components/expenses/expense-filters';
import { useExpenses } from '@/lib/hooks/use-expenses';
import { ExpenseFilterOptions } from '@/types';
import { ROUTES } from '@/constants';
import { Skeleton } from '@/components/ui/skeleton';

export default function ExpensesPage() {
  const [filters, setFilters] = useState<ExpenseFilterOptions>({});
  const { data, isLoading } = useExpenses(filters);

  const expenses = (data?.items || []) as any[];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground">Manage and track all your expenses</p>
        </div>
        <Button asChild>
          <Link href={ROUTES.EXPENSES.CREATE}>
            <Plus className="mr-2 h-4 w-4" />
            Add Expense
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <ExpenseFilters onFiltersChange={setFilters} />

      {/* List */}
      {isLoading ? (
        <Skeleton className="h-96" />
      ) : (
        <ExpenseList expenses={expenses} />
      )}
    </div>
  );
}
