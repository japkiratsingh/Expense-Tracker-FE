'use client';

/**
 * Expense Filters Component
 * Filter expenses by various criteria
 */

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCategories } from '@/lib/hooks/use-categories';
import { ExpenseFilters as ExpenseFiltersType } from '@/types';

interface ExpenseFiltersProps {
  onFiltersChange: (filters: ExpenseFiltersType) => void;
}

export function ExpenseFilters({ onFiltersChange }: ExpenseFiltersProps) {
  const [search, setSearch] = useState('');
  const { data: categoriesData } = useCategories();
  const categories = categoriesData?.items || [];

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onFiltersChange({ search: value });
  };

  const handleCategoryChange = (value: string) => {
    onFiltersChange({ categoryId: value === 'all' ? undefined : value });
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      <Select onValueChange={handleCategoryChange}>
        <SelectTrigger className="w-full md:w-[200px]">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category._id} value={category._id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
