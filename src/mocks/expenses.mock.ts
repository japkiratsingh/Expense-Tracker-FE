/**
 * Mock Expense Data
 * Realistic test data for expenses
 */

import { Expense } from '@/types';
import { format, subDays } from 'date-fns';

const generateExpenseDate = (daysAgo: number): string => {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
};

export const mockExpenses: Expense[] = [
  {
    _id: 'exp-001',
    userId: 'user-001',
    amount: 45.99,
    description: 'Lunch at Italian restaurant',
    date: generateExpenseDate(0),
    categoryId: 'cat-001',
    tags: ['tag-002', 'tag-007'],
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
    categoryId: 'cat-002',
    tags: ['tag-003'],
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
    categoryId: 'cat-003',
    tags: ['tag-002'],
    paymentMethod: 'online',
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
    categoryId: 'cat-007',
    tags: ['tag-004'],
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
    categoryId: 'cat-005',
    tags: ['tag-004'],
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
    categoryId: 'cat-001',
    tags: ['tag-002'],
    paymentMethod: 'cash',
    attachments: [],
    createdAt: subDays(new Date(), 3).toISOString(),
    updatedAt: subDays(new Date(), 3).toISOString(),
  },
  {
    _id: 'exp-007',
    userId: 'user-001',
    amount: 250.00,
    description: 'Flight tickets',
    date: generateExpenseDate(10),
    categoryId: 'cat-008',
    tags: ['tag-002', 'tag-007'],
    paymentMethod: 'credit',
    notes: 'Round trip to Seattle',
    attachments: [],
    createdAt: subDays(new Date(), 10).toISOString(),
    updatedAt: subDays(new Date(), 10).toISOString(),
  },
  {
    _id: 'exp-008',
    userId: 'user-001',
    amount: 35.00,
    description: 'Movie tickets',
    date: generateExpenseDate(4),
    categoryId: 'cat-004',
    tags: ['tag-002'],
    paymentMethod: 'debit',
    notes: 'Avatar 3 - IMAX',
    attachments: [],
    createdAt: subDays(new Date(), 4).toISOString(),
    updatedAt: subDays(new Date(), 4).toISOString(),
  },
  {
    _id: 'exp-009',
    userId: 'user-001',
    amount: 150.00,
    description: 'Grocery shopping',
    date: generateExpenseDate(6),
    categoryId: 'cat-001',
    tags: ['tag-002'],
    paymentMethod: 'debit',
    notes: 'Weekly groceries',
    attachments: [],
    createdAt: subDays(new Date(), 6).toISOString(),
    updatedAt: subDays(new Date(), 6).toISOString(),
  },
  {
    _id: 'exp-010',
    userId: 'user-001',
    amount: 60.00,
    description: 'Gym membership',
    date: generateExpenseDate(8),
    categoryId: 'user-cat-002',
    tags: ['tag-004', 'tag-006'],
    paymentMethod: 'online',
    notes: 'Monthly gym fee',
    attachments: [],
    createdAt: subDays(new Date(), 8).toISOString(),
    updatedAt: subDays(new Date(), 8).toISOString(),
  },
];

// Generate more expenses for the past 3 months
const generateMoreExpenses = (): Expense[] => {
  const additionalExpenses: Expense[] = [];
  const categories = ['cat-001', 'cat-002', 'cat-003', 'cat-004', 'cat-005'];
  const descriptions = [
    'Coffee',
    'Lunch',
    'Dinner',
    'Gas',
    'Parking',
    'Groceries',
    'Snacks',
    'Utilities',
    'Shopping',
  ];
  const paymentMethods: ('cash' | 'credit' | 'debit' | 'online')[] = [
    'cash',
    'credit',
    'debit',
    'online',
  ];

  for (let i = 11; i <= 50; i++) {
    const daysAgo = Math.floor(Math.random() * 90); // Past 3 months
    additionalExpenses.push({
      _id: `exp-${String(i).padStart(3, '0')}`,
      userId: 'user-001',
      amount: parseFloat((Math.random() * 200 + 10).toFixed(2)),
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      date: generateExpenseDate(daysAgo),
      categoryId: categories[Math.floor(Math.random() * categories.length)],
      tags: [],
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      attachments: [],
      createdAt: subDays(new Date(), daysAgo).toISOString(),
      updatedAt: subDays(new Date(), daysAgo).toISOString(),
    });
  }

  return additionalExpenses;
};

export const allMockExpenses = [...mockExpenses, ...generateMoreExpenses()];

export const getExpenseById = (id: string): Expense | undefined => {
  return allMockExpenses.find(expense => expense._id === id);
};

export const getExpensesByCategory = (categoryId: string): Expense[] => {
  return allMockExpenses.filter(expense => expense.categoryId === categoryId);
};

export const getExpensesByTag = (tagId: string): Expense[] => {
  return allMockExpenses.filter(expense => expense.tags?.includes(tagId));
};

export const filterExpenses = (expenses: Expense[], filters?: Record<string, unknown>): Expense[] => {
  if (!filters) return expenses;

  return expenses.filter(expense => {
    if (filters.search && typeof filters.search === 'string') {
      const searchLower = filters.search.toLowerCase();
      if (!expense.description.toLowerCase().includes(searchLower)) {
        return false;
      }
    }

    if (filters.category && expense.categoryId !== filters.category) {
      return false;
    }

    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }

    if (filters.endDate && expense.date > filters.endDate) {
      return false;
    }

    return true;
  });
};
