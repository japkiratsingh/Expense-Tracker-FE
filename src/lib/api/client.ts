/**
 * API Client
 * Axios-based HTTP client with authentication and error handling
 */

import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG, API_HEADERS, CONTENT_TYPES, STORAGE_KEYS } from '@/constants';
import { getStorageItem, setStorageItem } from '@/lib/utils/storage';

/**
 * Create Axios instance with default configuration
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      [API_HEADERS.CONTENT_TYPE]: CONTENT_TYPES.JSON,
      [API_HEADERS.ACCEPT]: CONTENT_TYPES.JSON,
    },
  });

  // Request interceptor - Add authentication token
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const accessToken = getStorageItem<string>(STORAGE_KEYS.ACCESS_TOKEN);

      if (accessToken && config.headers) {
        config.headers[API_HEADERS.AUTHORIZATION] = `Bearer ${accessToken}`;
      }

      return config;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - Handle errors and token refresh
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      // If unauthorized and not already retried, try to refresh token
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = getStorageItem<string>(STORAGE_KEYS.REFRESH_TOKEN);

          if (refreshToken) {
            // Attempt to refresh the access token
            const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/refresh`, {
              refreshToken,
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data.data;

            // Store new tokens
            setStorageItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
            setStorageItem(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);

            // Retry the original request with new token
            if (originalRequest.headers) {
              originalRequest.headers[API_HEADERS.AUTHORIZATION] = `Bearer ${accessToken}`;
            }

            return client(originalRequest);
          }
        } catch (refreshError) {
          // Refresh token failed - clear auth and redirect to login
          localStorage.clear();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return client;
};

/**
 * API Client Instance
 */
export const apiClient = createApiClient();

/**
 * Error Response Type
 */
export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

/**
 * Extract error message from API error
 */
export const extractErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const apiError = error.response?.data?.error;
    return apiError?.message || error.message || 'An unexpected error occurred';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
};

/**
 * Extract full API error details
 */
export const extractApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const apiError = error.response?.data?.error;
    return {
      message: apiError?.message || error.message || 'An unexpected error occurred',
      statusCode: error.response?.status,
      errors: apiError?.errors,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    };
  }

  return {
    message: 'An unexpected error occurred',
  };
};
