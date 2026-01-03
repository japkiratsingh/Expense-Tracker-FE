'use client';

/**
 * Create Expense Page
 */

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExpenseForm } from '@/components/expenses/expense-form';

export default function CreateExpensePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Expense</h1>
        <p className="text-muted-foreground">Add a new expense to your tracker</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expense Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ExpenseForm mode="create" />
        </CardContent>
      </Card>
    </div>
  );
}
