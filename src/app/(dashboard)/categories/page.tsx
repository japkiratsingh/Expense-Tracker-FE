'use client';

/**
 * Categories Page
 */

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryList } from '@/components/categories/category-list';
import { CategoryDialog } from '@/components/categories/category-dialog';
import { useCategories } from '@/lib/hooks/use-categories';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data, isLoading } = useCategories();

  const categories = data?.items || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">Organize your expenses by category</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      ) : (
        <CategoryList categories={categories} />
      )}

      <CategoryDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
