/**
 * Mock Auth Data
 * Realistic test data for authentication
 */

import { User } from '@/types';

export const mockUser: User = {
  _id: 'user-001',
  email: 'demo@example.com',
  firstName: 'John',
  lastName: 'Doe',
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-01T00:00:00.000Z',
};

export const mockAccessToken = 'mock-access-token-12345';
export const mockRefreshToken = 'mock-refresh-token-67890';

/**
 * Mock login credentials for testing
 */
export const MOCK_CREDENTIALS = {
  email: 'demo@example.com',
  password: 'password123',
};

/**
 * Mock user data for registration
 */
export const MOCK_REGISTER_DATA = {
  email: 'newuser@example.com',
  password: 'password123',
  firstName: 'Jane',
  lastName: 'Smith',
};
