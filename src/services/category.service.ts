/**
 * Category Service
 * Handles all category-related API calls
 */

import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';
import { Category, CreateCategoryData, UpdateCategoryData, PaginatedResponse } from '@/types';
import { mockCategories } from '@/mocks';

const ENABLE_MOCK = API_CONFIG.ENABLE_MOCK;

export const categoryService = {
  /**
   * Get all categories
   */
  async getAll(): Promise<PaginatedResponse<Category>> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return {
        items: mockCategories,
        pagination: {
          currentPage: 1,
          itemsPerPage: 50,
          totalItems: mockCategories.length,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false,
        },
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.CATEGORIES.LIST);
    return response.data;
  },

  /**
   * Get category by ID
   */
  async getById(id: string): Promise<Category> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      const category = mockCategories.find((c) => c._id === id);
      if (!category) throw new Error('Category not found');
      return category;
    }

    const response = await apiClient.get(API_ENDPOINTS.CATEGORIES.DETAIL(id));
    return response.data.data;
  },

  /**
   * Create new category
   */
  async create(data: CreateCategoryData): Promise<Category> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newCategory: Category = {
        _id: `cat-${Date.now()}`,
        userId: 'user-001',
        name: data.name,
        description: data.description,
        color: data.color || '#3B82F6',
        icon: data.icon || 'default',
        type: 'user',
        isActive: true,
        budget: data.budget,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return newCategory;
    }

    const response = await apiClient.post(API_ENDPOINTS.CATEGORIES.CREATE, data);
    return response.data.data;
  },

  /**
   * Update category
   */
  async update(id: string, data: UpdateCategoryData): Promise<Category> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const category = mockCategories.find((c) => c._id === id);
      if (!category) throw new Error('Category not found');
      return { ...category, ...data, updatedAt: new Date().toISOString() };
    }

    const response = await apiClient.put(API_ENDPOINTS.CATEGORIES.UPDATE(id), data);
    return response.data.data;
  },

  /**
   * Delete category
   */
  async delete(id: string): Promise<void> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return;
    }

    await apiClient.delete(API_ENDPOINTS.CATEGORIES.DELETE(id));
  },
};
