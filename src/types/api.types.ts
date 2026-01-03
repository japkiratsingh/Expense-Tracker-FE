/**
 * API Response Types
 * Standard response formats from the backend
 */

/**
 * Standard API Success Response
 */
export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message?: string;
  data: T;
}

/**
 * API Error Response
 */
export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    statusCode: number;
    errors?: Array<{
      field: string;
      message: string;
    }>;
  };
}

/**
 * Combined API Response Type
 */
export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * Pagination Metadata
 */
export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Paginated Response
 */
export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

/**
 * Query Parameters for Pagination
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

/**
 * Sort Parameters
 */
export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Date Range Filter
 */
export interface DateRangeFilter {
  startDate?: string;
  endDate?: string;
}

/**
 * Amount Range Filter
 */
export interface AmountRangeFilter {
  minAmount?: number;
  maxAmount?: number;
}
