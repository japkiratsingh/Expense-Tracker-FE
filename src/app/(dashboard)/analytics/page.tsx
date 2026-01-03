'use client';

/**
 * Recurring Expenses Page
 */

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RecurringList } from '@/components/recurring/recurring-list';
import { RecurringDialog } from '@/components/recurring/recurring-dialog';
import { useRecurringExpenses } from '@/lib/hooks/use-recurring';
import { RecurringExpense } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function RecurringPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editRecurring, setEditRecurring] = useState<RecurringExpense | null>(null);
  const { data, isLoading } = useRecurringExpenses();

  const recurring = data?.items || [];

  const handleEdit = (item: RecurringExpense) => {
    setEditRecurring(item);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recurring Expenses</h1>
          <p className="text-muted-foreground">Manage expenses that repeat regularly</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Recurring Expense
        </Button>
      </div>

      {/* List */}
      {isLoading ? (
        <Skeleton className="h-96" />
      ) : (
        <RecurringList recurring={recurring} onEdit={handleEdit} />
      )}

      <RecurringDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <RecurringDialog
        recurring={editRecurring || undefined}
        open={!!editRecurring}
        onOpenChange={(open) => !open && setEditRecurring(null)}
      />
    </div>
  );
}
