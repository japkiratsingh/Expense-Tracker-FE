/**
 * Attachment-related Constants
 * File types, size limits, categories
 */

/**
 * Attachment Categories
 */
export const ATTACHMENT_CATEGORIES = {
  RECEIPT: 'receipt',
  INVOICE: 'invoice',
  DOCUMENT: 'document',
  IMAGE: 'image',
  OTHER: 'other',
} as const;

export const ATTACHMENT_CATEGORY_LABELS: Record<string, string> = {
  [ATTACHMENT_CATEGORIES.RECEIPT]: 'Receipt',
  [ATTACHMENT_CATEGORIES.INVOICE]: 'Invoice',
  [ATTACHMENT_CATEGORIES.DOCUMENT]: 'Document',
  [ATTACHMENT_CATEGORIES.IMAGE]: 'Image',
  [ATTACHMENT_CATEGORIES.OTHER]: 'Other',
} as const;

/**
 * File Type Validation
 */
export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
] as const;

export const ALLOWED_DOCUMENT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'text/csv',
] as const;

export const ALLOWED_FILE_TYPES = [
  ...ALLOWED_IMAGE_TYPES,
  ...ALLOWED_DOCUMENT_TYPES,
] as const;

/**
 * File Size Limits (in bytes)
 */
export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5 MB
  DOCUMENT: 10 * 1024 * 1024, // 10 MB
  MAX: 10 * 1024 * 1024, // 10 MB
} as const;

/**
 * File Size Limits (human-readable)
 */
export const FILE_SIZE_LIMITS_READABLE = {
  IMAGE: '5 MB',
  DOCUMENT: '10 MB',
  MAX: '10 MB',
} as const;

/**
 * Maximum Files Per Expense
 */
export const MAX_FILES_PER_EXPENSE = 10;

/**
 * Thumbnail Configuration
 */
export const THUMBNAIL_CONFIG = {
  WIDTH: 200,
  HEIGHT: 200,
  QUALITY: 80,
  FORMAT: 'jpeg',
} as const;

/**
 * File Extension to MIME Type Mapping
 */
export const FILE_EXTENSION_TO_MIME: Record<string, string> = {
  // Images
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',

  // Documents
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  txt: 'text/plain',
  csv: 'text/csv',
} as const;

/**
 * Get file category from MIME type
 */
export const getFileCategoryFromMimeType = (mimeType: string): string => {
  if (ALLOWED_IMAGE_TYPES.includes(mimeType as typeof ALLOWED_IMAGE_TYPES[number])) {
    return ATTACHMENT_CATEGORIES.IMAGE;
  }
  if (mimeType === 'application/pdf') {
    return ATTACHMENT_CATEGORIES.DOCUMENT;
  }
  return ATTACHMENT_CATEGORIES.OTHER;
};
