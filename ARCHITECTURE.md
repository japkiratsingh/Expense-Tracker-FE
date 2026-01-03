# Expense Tracker Frontend - Architecture Guide

## 🏗️ Architectural Principles

This application is built following **SOLID principles** and **clean architecture** patterns to ensure:

- **Maintainability**: Easy to understand and modify
- **Scalability**: Can grow without major refactoring
- **Testability**: Components and services can be tested independently
- **Type Safety**: Full TypeScript coverage with strict mode
- **Developer Experience**: Clear structure for new developers

## 📐 Architecture Layers

### 1. **Presentation Layer** (`src/app/` & `src/components/`)

**Responsibility**: User interface and user interactions

- **App Router** (`src/app/`): Next.js 14 file-based routing
- **Components** (`src/components/`): Reusable UI components
  - `ui/`: Base shadcn/ui components
  - Feature folders: Domain-specific components
  - `common/`: Shared components across features
  - `layout/`: Application layout components

**Principles**:
- Components should be presentational (dumb) when possible
- Business logic belongs in services, not components
- Use composition over inheritance
- Keep components focused (Single Responsibility)

### 2. **Business Logic Layer** (`src/services/`)

**Responsibility**: Application business rules and data transformations

- Authentication logic
- Data validation before API calls
- Complex calculations and aggregations
- State transformations

**Principles**:
- Pure functions when possible
- No direct DOM manipulation
- Clear input/output contracts
- Testable without UI

### 3. **Data Access Layer** (`src/lib/api/`)

**Responsibility**: Communication with backend API

- API client configuration
- HTTP request/response handling
- Token management
- Error handling and retry logic

**Principles**:
- Centralized API calls
- Consistent error handling
- Type-safe requests and responses
- Abstraction over HTTP client (easy to swap Axios if needed)

### 4. **State Management** (`src/store/` & TanStack Query)

**Responsibility**: Application state and caching

- **Zustand**: Global UI state (auth, theme, sidebar)
- **TanStack Query**: Server state management
  - Automatic caching
  - Background refetching
  - Optimistic updates
  - Pagination

**Principles**:
- Server state separate from UI state
- Minimal global state
- Single source of truth
- Immutable state updates

### 5. **Type System** (`src/types/`)

**Responsibility**: Type safety across the application

- API contract types
- Domain entity types
- Component prop types
- Form data types

**Principles**:
- Types mirror backend API
- No `any` types (strict TypeScript)
- Reusable type compositions
- Clear type naming

### 6. **Constants & Configuration** (`src/constants/` & `src/config/`)

**Responsibility**: Application configuration and constants

- **Zero magic strings/numbers**
- API endpoints
- Route definitions
- Validation rules
- Default values

**Principles**:
- Single source of truth for values
- Type-safe constants
- Easy to update
- Environment-aware configuration

## 🔄 Data Flow

### Read Operations (GET)

```
User Interaction
    ↓
Component
    ↓
React Query Hook
    ↓
Service Layer
    ↓
API Client
    ↓
Backend API
    ↓
Response
    ↓
Type Transformation
    ↓
Cache (React Query)
    ↓
Component Update
```

### Write Operations (POST/PUT/DELETE)

```
User Interaction
    ↓
Form Validation (Zod)
    ↓
Component
    ↓
React Query Mutation
    ↓
Service Layer
    ↓
API Client
    ↓
Backend API
    ↓
Response
    ↓
Cache Invalidation
    ↓
Optimistic Update
    ↓
Component Update
```

## 🎯 Design Patterns

### 1. **Repository Pattern** (Services)

Services act as repositories, abstracting data access:

```typescript
// ❌ Bad: Direct API call in component
const expenses = await axios.get('/expenses');

// ✅ Good: Use service layer
const expenses = await expenseService.getAll(filters);
```

### 2. **Factory Pattern** (Mock Data)

Mock data factories for testing:

```typescript
export const createMockExpense = (overrides?: Partial<Expense>): Expense => {
  return {
    ...defaultExpense,
    ...overrides,
  };
};
```

### 3. **Strategy Pattern** (API Client)

Switch between mock and real API based on environment:

```typescript
const client = API_CONFIG.ENABLE_MOCK ? mockClient : apiClient;
```

### 4. **Observer Pattern** (React Query)

Components automatically update when data changes:

```typescript
const { data } = useExpenses();
// Component re-renders when data changes
```

### 5. **Adapter Pattern** (Type Transformations)

Transform API responses to match internal types:

```typescript
const adaptExpenseResponse = (apiExpense: ApiExpense): Expense => {
  // Transform if needed
  return expense;
};
```

## 🔐 Security Considerations

### 1. **Authentication**

- JWT tokens stored in localStorage
- Automatic token refresh
- Tokens included in API requests
- Clear auth on logout

### 2. **Data Validation**

- Client-side validation with Zod
- Server-side validation (backend)
- Type-safe form handling
- XSS prevention (React escapes by default)

### 3. **Error Handling**

- Never expose sensitive errors to users
- Log errors for debugging
- User-friendly error messages
- Proper error boundaries

## 📊 Performance Strategies

### 1. **Code Splitting**

- Route-based code splitting (Next.js automatic)
- Dynamic imports for large components
- Lazy loading of non-critical features

### 2. **Caching**

- React Query automatic caching
- Stale-while-revalidate strategy
- Background data refreshing
- Cache invalidation on mutations

### 3. **Memoization**

- `useMemo` for expensive calculations
- `useCallback` for function references
- `React.memo` for pure components

### 4. **Virtualization**

- Long lists with virtual scrolling
- Pagination for large datasets
- Infinite scroll for better UX

## 🧪 Testing Strategy

### Unit Tests

```typescript
// Test services independently
describe('expenseService', () => {
  it('should calculate total correctly', () => {
    const total = expenseService.calculateTotal(expenses);
    expect(total).toBe(expected);
  });
});
```

### Integration Tests

```typescript
// Test component + service integration
describe('ExpenseList', () => {
  it('should fetch and display expenses', async () => {
    render(<ExpenseList />);
    await waitFor(() => {
      expect(screen.getByText('Expense 1')).toBeInTheDocument();
    });
  });
});
```

### E2E Tests

```typescript
// Test complete user flows
test('user can create expense', async ({ page }) => {
  await page.goto('/expenses/create');
  await page.fill('[name="amount"]', '50.00');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/expenses');
});
```

## 🚀 Scalability Considerations

### 1. **Feature Folders**

Group related code together:

```
features/
  expenses/
    components/
    hooks/
    services/
    types/
```

### 2. **Micro-Frontends Ready**

- Independent deployments possible
- Clear domain boundaries
- Shared component library

### 3. **API Versioning**

```typescript
export const API_VERSIONS = {
  V1: '/api/v1',
  V2: '/api/v2',
} as const;
```

## 📝 Best Practices

### 1. **Component Organization**

```typescript
// 1. Imports
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

// 2. Types
interface Props {
  amount: number;
}

// 3. Component
export function ExpenseAmount({ amount }: Props) {
  // 4. Hooks
  const [isEditing, setIsEditing] = useState(false);

  // 5. Event handlers
  const handleEdit = () => setIsEditing(true);

  // 6. Render
  return <div onClick={handleEdit}>{formatCurrency(amount)}</div>;
}
```

### 2. **Custom Hooks**

Extract reusable logic:

```typescript
function useExpenseFilters() {
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const [debouncedFilters] = useDebounce(filters, 300);

  return { filters, setFilters, debouncedFilters };
}
```

### 3. **Error Boundaries**

Graceful error handling:

```typescript
<ErrorBoundary fallback={<ErrorPage />}>
  <ExpenseList />
</ErrorBoundary>
```

## 🔍 Debugging Tips

### 1. **React Query Devtools**

Inspect cache and queries in development

### 2. **TypeScript Strict Mode**

Catch errors during development

### 3. **ESLint**

Enforce code quality rules

### 4. **Browser DevTools**

- React DevTools
- Network tab for API calls
- Console for errors

## 📚 Further Reading

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
