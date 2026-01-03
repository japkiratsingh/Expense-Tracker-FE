# Next Steps - Development Guide

## 🎯 What You Have Now

You have a **production-ready foundation** for the Expense Tracker frontend with:

✅ **Complete project setup** with Next.js 14, TypeScript, Tailwind CSS
✅ **Comprehensive constants system** - Zero magic strings/numbers
✅ **Full TypeScript type system** - All entities and API responses typed
✅ **Mock data layer** - Ready for development without backend
✅ **API client** - Axios with auth token management
✅ **Utility functions** - Storage, formatting, class names
✅ **Build system** - Compiles successfully

## 🚀 How to Run

```bash
# Development server
npm run dev

# Production build
npm run build
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## 📋 Remaining Tasks

### Phase 1: Core Infrastructure (Priority: HIGH)

#### 1. Configure TanStack React Query

**File:** `src/config/query-client.config.ts`

```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});
```

**File:** `src/app/providers.tsx`

```typescript
'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/config/query-client.config';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

Update `src/app/layout.tsx` to wrap children with `<Providers>`.

#### 2. Install shadcn/ui Components

```bash
npx shadcn-ui@latest init
```

When prompted, choose:
- Style: Default
- Base color: Slate
- CSS variables: Yes

Then install commonly needed components:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add form
npx shadcn-ui@latest add table
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add select
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add calendar
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add skeleton
```

### Phase 2: Authentication (Priority: HIGH)

#### 3. Create Auth Store

**File:** `src/store/auth.store.ts`

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthStore } from '@/types';
import { STORAGE_KEYS } from '@/constants';

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: ({ user, accessToken, refreshToken }) => {
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      setUser: (user) => set({ user }),

      updateTokens: (accessToken, refreshToken) => {
        set({ accessToken, refreshToken });
      },

      clearAuth: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: STORAGE_KEYS.USER_DATA,
    }
  )
);
```

#### 4. Create Auth Service

**File:** `src/services/auth.service.ts`

```typescript
import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/constants';
import {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  RefreshTokenResponse,
  CurrentUserResponse,
} from '@/types';

// Mock implementation for development
const ENABLE_MOCK = process.env.NEXT_PUBLIC_ENABLE_MOCK_API === 'true';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (ENABLE_MOCK) {
      // Mock response
      return {
        user: {
          _id: 'user-001',
          email: credentials.email,
          firstName: 'John',
          lastName: 'Doe',
          createdAt: new Date().toISOString(),
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      };
    }

    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data.data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    if (ENABLE_MOCK) {
      // Mock response
      return {
        user: {
          _id: 'user-new',
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          createdAt: new Date().toISOString(),
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      };
    }

    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data.data;
  },

  async getCurrentUser(): Promise<CurrentUserResponse> {
    if (ENABLE_MOCK) {
      return {
        user: {
          _id: 'user-001',
          email: 'demo@example.com',
          firstName: 'John',
          lastName: 'Doe',
          createdAt: new Date().toISOString(),
        },
      };
    }

    const response = await apiClient.get(API_ENDPOINTS.AUTH.ME);
    return response.data.data;
  },

  async logout(): Promise<void> {
    if (!ENABLE_MOCK) {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    }
  },

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    });
    return response.data.data;
  },
};
```

#### 5. Create Auth Pages

Create these files:
- `src/app/(auth)/login/page.tsx`
- `src/app/(auth)/register/page.tsx`
- `src/components/auth/login-form.tsx`
- `src/components/auth/register-form.tsx`

### Phase 3: Layout & Navigation (Priority: HIGH)

#### 6. Create Layout Components

Create these components:
- `src/components/layout/dashboard-layout.tsx` - Main dashboard layout
- `src/components/layout/sidebar.tsx` - Navigation sidebar
- `src/components/layout/header.tsx` - Top header/navbar
- `src/components/layout/user-menu.tsx` - User dropdown menu

### Phase 4: Dashboard & Expenses (Priority: MEDIUM)

#### 7. Create Dashboard

**Files to create:**
- `src/app/(dashboard)/dashboard/page.tsx`
- `src/components/charts/expense-chart.tsx`
- `src/components/charts/category-pie-chart.tsx`
- `src/services/expense.service.ts`
- `src/lib/hooks/useExpenses.ts`
- `src/lib/hooks/useExpenseStats.ts`

#### 8. Create Expense Pages

**Files to create:**
- `src/app/(dashboard)/expenses/page.tsx` - List view
- `src/app/(dashboard)/expenses/create/page.tsx` - Create form
- `src/app/(dashboard)/expenses/[id]/edit/page.tsx` - Edit form
- `src/components/expenses/expense-list.tsx`
- `src/components/expenses/expense-form.tsx`
- `src/components/expenses/expense-filters.tsx`
- `src/components/expenses/expense-card.tsx`

### Phase 5: Categories, Tags, Recurring (Priority: MEDIUM)

#### 9-11. Create remaining entity pages

Follow similar pattern as expenses for:
- Categories
- Tags
- Recurring Expenses

### Phase 6: File Attachments (Priority: LOW)

#### 12. File Upload Component

Create file upload and attachment management components.

## 🎨 Recommended Component Structure

```typescript
/**
 * Component Description
 */

'use client'; // If needed

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { QUERY_KEYS } from '@/constants';

interface Props {
  // Props
}

export function MyComponent({ prop }: Props) {
  // 1. Hooks
  const [state, setState] = useState();
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.EXPENSES.ALL,
    queryFn: () => expenseService.getAll(),
  });

  // 2. Event Handlers
  const handleClick = () => {
    // ...
  };

  // 3. Render
  if (isLoading) return <LoadingSkeleton />;

  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

## 📚 Documentation to Reference

1. **Constants:** `src/constants/index.ts` - All constants
2. **Types:** `src/types/index.ts` - All type definitions
3. **Mock Data:** `src/mocks/index.ts` - Example data
4. **API Client:** `src/lib/api/client.ts` - HTTP client
5. **Utilities:** `src/lib/utils/index.ts` - Helper functions

## 🔍 Tips for Development

1. **Start with mock data** - Use `NEXT_PUBLIC_ENABLE_MOCK_API=true`
2. **Reference existing types** - Everything is already typed
3. **Use constants** - Never hardcode strings or numbers
4. **Follow folder structure** - Keep similar files together
5. **Check README.md** - Comprehensive project documentation
6. **Check ARCHITECTURE.md** - Understand the design patterns

## ⚡ Quick Start Development

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Create your first page:**
   - Start with the dashboard
   - Use mock data for testing
   - Reference types from `src/types/`
   - Use constants from `src/constants/`

3. **Install shadcn components as needed:**
   ```bash
   npx shadcn-ui@latest add [component-name]
   ```

4. **Test the build:**
   ```bash
   npm run build
   ```

## 🎯 Success Criteria

Your implementation is complete when:

- [ ] Users can register and login
- [ ] Dashboard shows expense statistics
- [ ] Users can create, read, update, delete expenses
- [ ] Filtering and search work correctly
- [ ] Categories and tags are manageable
- [ ] Recurring expenses can be created
- [ ] File attachments can be uploaded
- [ ] Data exports to CSV/JSON
- [ ] Application is responsive
- [ ] All TypeScript errors are resolved
- [ ] Build succeeds without errors

## 🚦 Current Status

✅ **Foundation Complete (40%)**
- Project setup
- Type system
- Constants
- Mock data
- API client

🔄 **Next: Authentication & Layout (30%)**
- React Query setup
- shadcn/ui installation
- Auth system
- Layout components

⏳ **Remaining: Features (30%)**
- Dashboard
- CRUD pages
- Analytics
- File uploads

## 💡 Need Help?

1. Check the types in `src/types/` for API contracts
2. Review mock data in `src/mocks/` for examples
3. Reference constants in `src/constants/` for values
4. Look at the API client in `src/lib/api/client.ts`
5. Read ARCHITECTURE.md for design patterns

---

**You have a solid, production-ready foundation. Happy coding! 🚀**
