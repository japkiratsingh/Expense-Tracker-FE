/**
 * Category-related Constants
 * Default categories, icons, colors, etc.
 */

/**
 * Category Types
 */
export const CATEGORY_TYPES = {
  SYSTEM: 'system',
  USER: 'user',
  ALL: 'all',
} as const;

export const CATEGORY_TYPE_LABELS: Record<string, string> = {
  [CATEGORY_TYPES.SYSTEM]: 'System',
  [CATEGORY_TYPES.USER]: 'Custom',
  [CATEGORY_TYPES.ALL]: 'All',
} as const;

/**
 * Validation Limits
 */
export const CATEGORY_LIMITS = {
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 50,
  MAX_DESCRIPTION_LENGTH: 200,
  MIN_BUDGET: 0,
  MAX_BUDGET: 999999999.99,
} as const;

/**
 * Default Category Colors
 */
export const DEFAULT_CATEGORY_COLORS = [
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
] as const;

/**
 * Category Icons
 * Icons available for categories (using Lucide React)
 */
export const CATEGORY_ICONS = [
  'utensils', // Food & Dining
  'car', // Transportation
  'home', // Housing
  'zap', // Utilities
  'heart', // Healthcare
  'shopping-bag', // Shopping
  'plane', // Travel
  'dumbbell', // Fitness
  'graduation-cap', // Education
  'briefcase', // Work
  'gift', // Gifts
  'music', // Entertainment
  'smartphone', // Technology
  'wallet', // Finance
  'users', // Family
  'coffee', // Cafe
  'book', // Books
  'scissors', // Services
  'wrench', // Maintenance
  'package', // Other
] as const;

/**
 * Default System Categories
 * These mirror the backend default categories
 */
export const DEFAULT_CATEGORIES = [
  {
    name: 'Food & Dining',
    description: 'Restaurants, groceries, and food delivery',
    color: '#FF6B6B',
    icon: 'utensils',
  },
  {
    name: 'Transportation',
    description: 'Gas, public transit, rideshare, and vehicle expenses',
    color: '#4ECDC4',
    icon: 'car',
  },
  {
    name: 'Shopping',
    description: 'Clothing, electronics, and general shopping',
    color: '#45B7D1',
    icon: 'shopping-bag',
  },
  {
    name: 'Entertainment',
    description: 'Movies, events, hobbies, and recreation',
    color: '#FFA07A',
    icon: 'music',
  },
  {
    name: 'Bills & Utilities',
    description: 'Electricity, water, internet, and phone bills',
    color: '#98D8C8',
    icon: 'zap',
  },
  {
    name: 'Healthcare',
    description: 'Medical expenses, insurance, and pharmacy',
    color: '#F7DC6F',
    icon: 'heart',
  },
  {
    name: 'Housing',
    description: 'Rent, mortgage, and home maintenance',
    color: '#BB8FCE',
    icon: 'home',
  },
  {
    name: 'Travel',
    description: 'Flights, hotels, and vacation expenses',
    color: '#85C1E2',
    icon: 'plane',
  },
] as const;
