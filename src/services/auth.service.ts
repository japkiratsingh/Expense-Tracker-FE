/**
 * Authentication Service
 * Handles all authentication-related API calls
 * Currently uses mock data
 */

import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';
import {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  RefreshTokenResponse,
  CurrentUserResponse,
} from '@/types';
import { mockUser, mockAccessToken, mockRefreshToken, MOCK_CREDENTIALS } from '@/mocks';

const ENABLE_MOCK = API_CONFIG.ENABLE_MOCK;

export const authService = {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (ENABLE_MOCK) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Check credentials
      if (
        credentials.email === MOCK_CREDENTIALS.email &&
        credentials.password === MOCK_CREDENTIALS.password
      ) {
        return {
          user: mockUser,
          accessToken: mockAccessToken,
          refreshToken: mockRefreshToken,
        };
      } else {
        throw new Error('Invalid email or password');
      }
    }

    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data.data;
  },

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    if (ENABLE_MOCK) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      return {
        user: {
          _id: 'user-new-' + Date.now(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          createdAt: new Date().toISOString(),
        },
        accessToken: mockAccessToken,
        refreshToken: mockRefreshToken,
      };
    }

    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data.data;
  },

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<CurrentUserResponse> {
    if (ENABLE_MOCK) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      return {
        user: mockUser,
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.AUTH.ME);
    return response.data.data;
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    if (ENABLE_MOCK) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      return;
    }

    await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    if (ENABLE_MOCK) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      return {
        accessToken: mockAccessToken,
        refreshToken: mockRefreshToken,
      };
    }

    const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    });
    return response.data.data;
  },
};
