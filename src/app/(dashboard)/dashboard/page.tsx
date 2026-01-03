"use client";

/**
 * Dashboard Page
 */

import { IndianRupeeIcon, Receipt, TrendingUp, Wallet } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ExpenseChart } from "@/components/charts/expense-chart";
import { CategoryPieChart } from "@/components/charts/category-pie-chart";
import { RecentExpenses } from "@/components/dashboard/recent-expenses";
import { Button } from "@/components/ui/button";
import {
  useExpenses,
  useExpenseStats,
  useCategoryStats,
  useMonthlyStats,
} from "@/lib/hooks/use-expenses";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useExpenseStats();
  const { data: categoryStats, isLoading: categoryLoading } =
    useCategoryStats();
  const { data: monthlyStats, isLoading: monthlyLoading } = useMonthlyStats();
  const { data: expensesData, isLoading: expensesLoading } = useExpenses({
    limit: 5,
    page: 1,
  });

  const recentExpenses = (expensesData?.items || []) as any[];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your expenses and financial insights
          </p>
        </div>
        <Button asChild>
          <Link href={ROUTES.EXPENSES.CREATE}>
            <Plus className="mr-2 h-4 w-4" />
            Add Expense
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsLoading ? (
          <>
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </>
        ) : (
          <>
            <StatsCard
              title="Total Expenses"
              value={formatCurrency(stats?.totalAmount || 0)}
              icon={IndianRupeeIcon}
              trend={{
                value: stats?.percentageChange || 0,
                isPositive: (stats?.percentageChange || 0) >= 0,
              }}
            />
            <StatsCard
              title="This Month"
              value={formatCurrency(stats?.currentMonthTotal || 0)}
              icon={Wallet}
            />
            <StatsCard
              title="Average Expense"
              value={formatCurrency(stats?.averageAmount || 0)}
              icon={TrendingUp}
            />
            <StatsCard
              title="Total Transactions"
              value={stats?.totalExpenses.toString() || "0"}
              icon={Receipt}
            />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {monthlyLoading ? (
          <Skeleton className="h-[400px]" />
        ) : (
          <ExpenseChart data={monthlyStats || []} />
        )}
        {categoryLoading ? (
          <Skeleton className="h-[400px]" />
        ) : (
          <CategoryPieChart data={categoryStats || []} />
        )}
      </div>

      {/* Recent Expenses */}
      {expensesLoading ? (
        <Skeleton className="h-96" />
      ) : (
        <RecentExpenses expenses={recentExpenses} />
      )}
    </div>
  );
}
