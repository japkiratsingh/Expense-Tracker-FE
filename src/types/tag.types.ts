/**
 * Tag Types
 * Tag entity and related types
 */

/**
 * Tag Entity
 */
export interface Tag {
  _id: string;
  userId: string;
  name: string;
  color: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Create Tag Data
 */
export interface CreateTagData {
  name: string;
  color?: string;
}

/**
 * Update Tag Data
 */
export interface UpdateTagData {
  name?: string;
  color?: string;
}

/**
 * Tag List Response
 */
export interface TagListResponse {
  tags: Tag[];
  count: number;
}

/**
 * Tag Merge Request
 */
export interface TagMergeRequest {
  targetTagId: string;
}

/**
 * Tag Merge Response
 */
export interface TagMergeResponse {
  mergedCount: number;
  sourceTag: {
    _id: string;
    name: string;
  };
  targetTag: {
    _id: string;
    name: string;
  };
}

/**
 * Tag Expenses Response
 */
export interface TagExpensesResponse {
  expenses: unknown[]; // Will be defined in expense.types.ts
  count: number;
  tag: {
    _id: string;
    name: string;
    color: string;
  };
}

/**
 * Tag Statistics
 */
export interface TagStatistics {
  tagId: string;
  tagName: string;
  count: number;
  totalAmount: number;
  percentage: number;
  averageAmount: number;
}
