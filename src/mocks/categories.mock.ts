/**
 * Mock Category Data
 * Realistic test data for categories
 */

import { Category } from '@/types';

export const mockCategories: Category[] = [
  {
    _id: 'cat-001',
    name: 'Food & Dining',
    description: 'Restaurants, groceries, and food delivery',
    color: '#FF6B6B',
    icon: 'utensils',
    type: 'system',
    isActive: true,
    budget: 500,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-002',
    name: 'Transportation',
    description: 'Gas, public transit, rideshare, and vehicle expenses',
    color: '#4ECDC4',
    icon: 'car',
    type: 'system',
    isActive: true,
    budget: 300,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-003',
    name: 'Shopping',
    description: 'Clothing, electronics, and general shopping',
    color: '#45B7D1',
    icon: 'shopping-bag',
    type: 'system',
    isActive: true,
    budget: 200,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-004',
    name: 'Entertainment',
    description: 'Movies, events, hobbies, and recreation',
    color: '#FFA07A',
    icon: 'music',
    type: 'system',
    isActive: true,
    budget: 150,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-005',
    name: 'Bills & Utilities',
    description: 'Electricity, water, internet, and phone bills',
    color: '#98D8C8',
    icon: 'zap',
    type: 'system',
    isActive: true,
    budget: 400,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-006',
    name: 'Healthcare',
    description: 'Medical expenses, insurance, and pharmacy',
    color: '#F7DC6F',
    icon: 'heart',
    type: 'system',
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-007',
    name: 'Housing',
    description: 'Rent, mortgage, and home maintenance',
    color: '#BB8FCE',
    icon: 'home',
    type: 'system',
    isActive: true,
    budget: 1500,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'cat-008',
    name: 'Travel',
    description: 'Flights, hotels, and vacation expenses',
    color: '#85C1E2',
    icon: 'plane',
    type: 'system',
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    _id: 'user-cat-001',
    userId: 'user-001',
    name: 'Freelance Work',
    description: 'Income from freelance projects',
    color: '#4A90E2',
    icon: 'briefcase',
    type: 'user',
    isActive: true,
    budget: 5000,
    createdAt: '2025-12-01T10:00:00.000Z',
    updatedAt: '2025-12-01T10:00:00.000Z',
  },
  {
    _id: 'user-cat-002',
    userId: 'user-001',
    name: 'Gym & Fitness',
    description: 'Gym membership and fitness classes',
    color: '#2ECC71',
    icon: 'dumbbell',
    type: 'user',
    isActive: true,
    budget: 100,
    createdAt: '2025-12-01T11:00:00.000Z',
    updatedAt: '2025-12-01T11:00:00.000Z',
  },
];

export const getCategoryById = (id: string): Category | undefined => {
  return mockCategories.find(category => category._id === id);
};

export const getCategoriesByType = (type: 'system' | 'user' | 'all'): Category[] => {
  if (type === 'all') return mockCategories;
  return mockCategories.filter(category => category.type === type);
};
