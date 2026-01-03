/**
 * Mock Expense Data with Full Relations
 * Expenses with populated category and tags
 */

import { ExpenseWithRelations, ExpenseFilterOptions } from '@/types';
import { format, subDays } from 'date-fns';
import { mockCategories } from './categories.mock';
import { mockTags } from './tags.mock';

const generateExpenseDate = (daysAgo: number): string => {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
};

// Helper to get category by ID
const getCategoryById = (id: string) => {
  return mockCategories.find((c) => c._id === id) || mockCategories[0];
};

// Helper to get tags by IDs
const getTagsByIds = (ids: string[]) => {
  return mockTags.filter((t) => ids.includes(t._id));
};

export const mockExpensesWithRelations: ExpenseWithRelations[] = [
  {
    _id: 'exp-001',
    userId: 'user-001',
    amount: 45.99,
    description: 'Lunch at Italian restaurant',
    date: generateExpenseDate(0),
    category: getCategoryById('cat-001'),
    tags: getTagsByIds(['tag-002', 'tag-007']),
    paymentMethod: 'credit',
    notes: 'Business lunch with client',
    attachments: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'exp-002',
    userId: 'user-001',
    amount: 120.50,
    description: 'Gas fill-up',
    date: generateExpenseDate(1),
    category: getCategoryById('cat-002'),
    tags: getTagsByIds(['tag-003']),
    paymentMethod: 'debit',
    attachments: [],
    createdAt: subDays(new Date(), 1).toISOString(),
    updatedAt: subDays(new Date(), 1).toISOString(),
  },
  {
    _id: 'exp-003',
    userId: 'user-001',
    amount: 89.99,
    description: 'New running shoes',
    date: generateExpenseDate(2),
    category: getCategoryById('cat-003'),
    tags: getTagsByIds(['tag-002']),
    paymentMethod: 'credit',
    notes: 'Nike Air Zoom',
    attachments: [],
    createdAt: subDays(new Date(), 2).toISOString(),
    updatedAt: subDays(new Date(), 2).toISOString(),
  },
  {
    _id: 'exp-004',
    userId: 'user-001',
    amount: 1200.00,
    description: 'Monthly rent',
    date: generateExpenseDate(5),
    category: getCategoryById('cat-007'),
    tags: getTagsByIds(['tag-004']),
    paymentMethod: 'online',
    notes: 'Apartment rent for December',
    attachments: [],
    recurringExpenseId: 'rec-001',
    createdAt: subDays(new Date(), 5).toISOString(),
    updatedAt: subDays(new Date(), 5).toISOString(),
  },
  {
    _id: 'exp-005',
    userId: 'user-001',
    amount: 75.00,
    description: 'Electric bill',
    date: generateExpenseDate(7),
    category: getCategoryById('cat-005'),
    tags: getTagsByIds(['tag-004']),
    paymentMethod: 'online',
    attachments: [],
    createdAt: subDays(new Date(), 7).toISOString(),
    updatedAt: subDays(new Date(), 7).toISOString(),
  },
  {
    _id: 'exp-006',
    userId: 'user-001',
    amount: 15.50,
    description: 'Coffee and pastry',
    date: generateExpenseDate(3),
    category: getCategoryById('cat-001'),
    tags: getTagsByIds(['tag-002']),
    paymentMethod: 'cash',
    attachments: [],
    createdAt: subDays(new Date(), 3).toISOString(),
    updatedAt: subDays(new Date(), 3).toISOString(),
  },
];

// Generate more expenses
const generateMoreExpenses = (): ExpenseWithRelations[] => {
  const additionalExpenses: ExpenseWithRelations[] = [];
  const descriptions = [
    'Grocery shopping',
    'Movie tickets',
    'Restaurant dinner',
    'Online shopping',
    'Gym membership',
    'Phone bill',
    'Internet bill',
    'Book purchase',
    'Coffee shop',
    'Taxi ride',
  ];

  for (let i = 0; i < 20; i++) {
    const randomCat = mockCategories[Math.floor(Math.random() * mockCategories.length)];
    const randomTag = mockTags[Math.floor(Math.random() * mockTags.length)];

    additionalExpenses.push({
      _id: `exp-${String(i + 100).padStart(3, '0')}`,
      userId: 'user-001',
      amount: Math.floor(Math.random() * 500) + 10,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      date: generateExpenseDate(Math.floor(Math.random() * 30)),
      category: randomCat,
      tags: [randomTag],
      paymentMethod: (['cash', 'credit', 'debit', 'online'][
        Math.floor(Math.random() * 4)
      ] || 'cash') as 'cash' | 'credit' | 'debit' | 'online',
      attachments: [],
      createdAt: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
      updatedAt: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
    });
  }

  return additionalExpenses;
};

export const allMockExpensesWithRelations = [
  ...mockExpensesWithRelations,
  ...generateMoreExpenses(),
];

export const getExpenseByIdWithRelations = (id: string): ExpenseWithRelations | undefined => {
  return allMockExpensesWithRelations.find((expense) => expense._id === id);
};

export const filterExpensesWithRelations = (
  expenses: ExpenseWithRelations[],
  filters?: ExpenseFilterOptions
): ExpenseWithRelations[] => {
  if (!filters) return expenses;

  return expenses.filter((expense) => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      if (!expense.description.toLowerCase().includes(searchLower)) {
        return false;
      }
    }

    if (filters.categoryId && expense.category._id !== filters.categoryId) {
      return false;
    }

    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }

    if (filters.endDate && expense.date > String(filters.endDate)) {
      return false;
    }

    return true;
  });
};
