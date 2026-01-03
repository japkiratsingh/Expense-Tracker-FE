"use client";

/**
 * Edit Expense Page
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExpenseForm } from "@/components/expenses/expense-form";
import { useExpense } from "@/lib/hooks/use-expenses";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "next/navigation";

export default function EditExpensePage() {
  const { id } = useParams();
  const { data: expense, isLoading } = useExpense(id as string);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Skeleton className="h-20" />
        <Skeleton className="h-[600px]" />
      </div>
    );
  }

  if (!expense) {
    return <div>Expense not found</div>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Expense</h1>
        <p className="text-muted-foreground">Update expense details</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expense Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ExpenseForm expense={expense} mode="edit" />
        </CardContent>
      </Card>
    </div>
  );
}
