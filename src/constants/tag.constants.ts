/**
 * Tag-related Constants
 * Tag limits, colors, etc.
 */

/**
 * Validation Limits
 */
export const TAG_LIMITS = {
  MIN_NAME_LENGTH: 1,
  MAX_NAME_LENGTH: 30,
  MAX_TAGS_PER_USER: 100,
} as const;

/**
 * Default Tag Colors
 */
export const DEFAULT_TAG_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Light Salmon
  '#98D8C8', // Mint
  '#F7DC6F', // Yellow
  '#BB8FCE', // Purple
  '#85C1E2', // Sky Blue
  '#F8B88B', // Peach
  '#AAB7B8', // Gray
  '#E74C3C', // Strong Red
  '#3498DB', // Strong Blue
  '#2ECC71', // Green
  '#F39C12', // Orange
  '#9B59B6', // Purple
  '#1ABC9C', // Turquoise
  '#E67E22', // Dark Orange
  '#95A5A6', // Light Gray
] as const;

/**
 * Get a random tag color
 */
export const getRandomTagColor = (): string => {
  const randomIndex = Math.floor(Math.random() * DEFAULT_TAG_COLORS.length);
  return DEFAULT_TAG_COLORS[randomIndex];
};
