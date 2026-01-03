/**
 * Mock Tag Data
 * Realistic test data for tags
 */

import { Tag } from '@/types';

export const mockTags: Tag[] = [
  {
    _id: 'tag-001',
    userId: 'user-001',
    name: 'urgent',
    color: '#E74C3C',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-002',
    userId: 'user-001',
    name: 'personal',
    color: '#3498DB',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-003',
    userId: 'user-001',
    name: 'business',
    color: '#2ECC71',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-004',
    userId: 'user-001',
    name: 'recurring',
    color: '#F39C12',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-005',
    userId: 'user-001',
    name: 'tax-deductible',
    color: '#9B59B6',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-006',
    userId: 'user-001',
    name: 'subscription',
    color: '#1ABC9C',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
  {
    _id: 'tag-007',
    userId: 'user-001',
    name: 'one-time',
    color: '#95A5A6',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
  },
];

export const getTagById = (id: string): Tag | undefined => {
  return mockTags.find(tag => tag._id === id);
};

export const getTagsByIds = (ids: string[]): Tag[] => {
  return mockTags.filter(tag => ids.includes(tag._id));
};
