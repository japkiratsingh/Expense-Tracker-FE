/**
 * Tag Service
 * Handles all tag-related API calls
 */

import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';
import { Tag, CreateTagData, UpdateTagData } from '@/types';
import { mockTags } from '@/mocks';

const ENABLE_MOCK = API_CONFIG.ENABLE_MOCK;

export const tagService = {
  /**
   * Get all tags
   */
  async getAll(): Promise<Tag[]> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockTags;
    }

    const response = await apiClient.get(API_ENDPOINTS.TAGS.LIST);
    return response.data.data;
  },

  /**
   * Get tag by ID
   */
  async getById(id: string): Promise<Tag> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      const tag = mockTags.find((t) => t._id === id);
      if (!tag) throw new Error('Tag not found');
      return tag;
    }

    const response = await apiClient.get(API_ENDPOINTS.TAGS.DETAIL(id));
    return response.data.data;
  },

  /**
   * Create new tag
   */
  async create(data: CreateTagData): Promise<Tag> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newTag: Tag = {
        _id: `tag-${Date.now()}`,
        userId: 'user-001',
        name: data.name,
        color: data.color || '#3B82F6',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return newTag;
    }

    const response = await apiClient.post(API_ENDPOINTS.TAGS.CREATE, data);
    return response.data.data;
  },

  /**
   * Update tag
   */
  async update(id: string, data: UpdateTagData): Promise<Tag> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const tag = mockTags.find((t) => t._id === id);
      if (!tag) throw new Error('Tag not found');
      return { ...tag, ...data, updatedAt: new Date().toISOString() };
    }

    const response = await apiClient.put(API_ENDPOINTS.TAGS.UPDATE(id), data);
    return response.data.data;
  },

  /**
   * Delete tag
   */
  async delete(id: string): Promise<void> {
    if (ENABLE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return;
    }

    await apiClient.delete(API_ENDPOINTS.TAGS.DELETE(id));
  },
};
