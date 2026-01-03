/**
 * Attachment Types
 * File attachment entity and related types
 */

/**
 * Attachment Category Type
 */
export type AttachmentCategory = 'receipt' | 'invoice' | 'document' | 'image' | 'other';

/**
 * Attachment Entity
 */
export interface Attachment {
  _id: string;
  userId: string;
  expenseId: string;
  originalName: string;
  filename: string;
  mimeType: string;
  size: number;
  readableSize: string;
  path: string;
  thumbnailPath?: string;
  category: AttachmentCategory;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Upload Attachment Data
 */
export interface UploadAttachmentData {
  file: File;
  category?: AttachmentCategory;
}

/**
 * Attachment List Response
 */
export interface AttachmentListResponse {
  attachments: Attachment[];
  count: number;
  totalSize: number;
  totalSizeReadable: string;
}

/**
 * Storage Statistics by Category
 */
export interface StorageStatisticsByCategory {
  count: number;
  size: number;
  sizeReadable: string;
}

/**
 * Storage Statistics Response
 */
export interface StorageStatisticsResponse {
  statistics: {
    totalFiles: number;
    totalSize: number;
    totalSizeReadable: string;
    totalImages: number;
    totalDocuments: number;
    imageSize: number;
    imageSizeReadable: string;
    documentSize: number;
    documentSizeReadable: string;
    byCategory: Record<AttachmentCategory, StorageStatisticsByCategory>;
  };
}

/**
 * File Validation Result
 */
export interface FileValidationResult {
  isValid: boolean;
  errors: string[];
}
