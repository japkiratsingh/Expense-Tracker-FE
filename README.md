# Expense Tracker Frontend

A production-ready Next.js frontend application for managing personal expenses. Built with TypeScript, shadcn/ui, Tailwind CSS, and TanStack React Query.

## 🚀 Project Status

This project has been initialized with a **production-grade architecture** following SOLID principles and industry best practices.

### ✅ Completed

1. **Project Setup & Configuration**
   - Next.js 14 with TypeScript
   - Tailwind CSS configuration
   - ESLint and TypeScript strict mode
   - Environment variables setup

2. **Comprehensive Constants System**
   - API endpoints and configuration
   - Application-wide constants
   - Route definitions
   - Validation rules
   - **Zero magic strings or numbers in codebase**

3. **TypeScript Type System**
   - Complete type definitions for all entities
   - API response types
   - Form data types
   - Filter and query types

4. **Mock Data Layer**
   - Realistic mock data for development
   - Categories, Tags, Expenses, Recurring Expenses
   - Auth mock data with demo credentials

5. **Utilities & Helpers**
   - Storage utilities (localStorage wrapper)
   - Formatting utilities (currency, dates, file sizes)
   - Class name utility (cn)

6. **API Client**
   - Axios-based HTTP client
   - Automatic token management
   - Request/Response interceptors
   - Error handling

### 🔄 In Progress / Next Steps

7. **TanStack React Query Setup**
8. **shadcn/ui Components Installation**
9. **Authentication System**
10. **Layout Components**
11. **Dashboard & Pages**

## 📁 Project Structure

```
src/
├── app/                          # Next.js app directory (routes)
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   ├── auth/                     # Authentication components
│   ├── expenses/                 # Expense-related components
│   ├── categories/               # Category components
│   ├── tags/                     # Tag components
│   ├── recurring/                # Recurring expense components
│   ├── charts/                   # Chart/visualization components
│   ├── layout/                   # Layout components (nav, sidebar)
│   └── common/                   # Shared/common components
├── lib/                          # Core libraries
│   ├── api/                      # API client and services
│   ├── hooks/                    # Custom React hooks
│   ├── utils/                    # Utility functions
│   └── validations/              # Zod validation schemas
├── types/                        # TypeScript type definitions
│   ├── api.types.ts              # API-related types
│   ├── auth.types.ts             # Authentication types
│   ├── category.types.ts         # Category types
│   ├── expense.types.ts          # Expense types
│   ├── recurring.types.ts        # Recurring expense types
│   ├── tag.types.ts              # Tag types
│   ├── attachment.types.ts       # Attachment types
│   └── index.ts                  # Type exports
├── constants/                    # Application constants
│   ├── api.constants.ts          # API configuration & endpoints
│   ├── app.constants.ts          # App-wide constants
│   ├── routes.constants.ts       # Route definitions
│   ├── expense.constants.ts      # Expense-related constants
│   ├── category.constants.ts     # Category constants
│   ├── tag.constants.ts          # Tag constants
│   ├── recurring.constants.ts    # Recurring expense constants
│   ├── attachment.constants.ts   # Attachment constants
│   ├── validation.constants.ts   # Validation messages
│   └── index.ts                  # Constants exports
├── mocks/                        # Mock data for development
│   ├── auth.mock.ts              # Mock authentication data
│   ├── categories.mock.ts        # Mock category data
│   ├── expenses.mock.ts          # Mock expense data
│   ├── recurring.mock.ts         # Mock recurring expenses
│   ├── tags.mock.ts              # Mock tag data
│   └── index.ts                  # Mock exports
├── services/                     # Business logic services
│   ├── auth.service.ts           # Authentication service
│   ├── expense.service.ts        # Expense service
│   └── ...                       # Other services
├── store/                        # State management (Zustand)
│   └── auth.store.ts             # Authentication store
└── config/                       # Configuration files
    ├── site.config.ts            # Site configuration
    └── query-client.config.ts    # React Query configuration
```

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **HTTP Client:** Axios
- **Form Handling:** React Hook Form + Zod
- **Date Handling:** date-fns
- **Charts:** Recharts
- **Icons:** Lucide React

## 🚦 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Set Up Environment Variables**

The `.env.local` file is already configured:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api

# App Configuration
NEXT_PUBLIC_APP_NAME=Expense Tracker
NEXT_PUBLIC_APP_DESCRIPTION=Manage your expenses efficiently

# Feature Flags
NEXT_PUBLIC_ENABLE_MOCK_API=true
```

3. **Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 🎨 Code Quality Standards

This project follows strict production-ready standards:

### 1. **Zero Magic Strings/Numbers**
   - All strings and numbers are defined in constants files
   - Easy to maintain and update
   - Type-safe constant access

### 2. **SOLID Principles**
   - Single Responsibility: Each module has one job
   - Open/Closed: Extensible without modification
   - Liskov Substitution: Type-safe interfaces
   - Interface Segregation: Focused type definitions
   - Dependency Inversion: Abstractions over concretions

### 3. **TypeScript Strict Mode**
   - Complete type coverage
   - No `any` types (warnings for explicit any)
   - Strict null checks
   - Unused variable/parameter detection

### 4. **Modular Architecture**
   - Clear separation of concerns
   - Reusable components
   - Service layer for business logic
   - Utility functions for common operations

### 5. **Error Handling**
   - Comprehensive error handling
   - User-friendly error messages
   - API error extraction
   - Type-safe error responses

## 📝 Development Guidelines

### Adding New Features

1. **Define Types** in `src/types/`
2. **Add Constants** in `src/constants/`
3. **Create Mock Data** in `src/mocks/` (if applicable)
4. **Build Service** in `src/services/`
5. **Create Components** in appropriate `src/components/` subfolder
6. **Add Routes** in `src/app/`

### Naming Conventions

- **Files:** kebab-case (`expense-card.tsx`)
- **Components:** PascalCase (`ExpenseCard`)
- **Functions:** camelCase (`getExpenseById`)
- **Constants:** UPPER_SNAKE_CASE (`API_ENDPOINTS`)
- **Types:** PascalCase (`ExpenseType`)

### Component Structure

```typescript
/**
 * Component Description
 * Additional details if needed
 */

import { /* imports */ } from 'module';

interface ComponentNameProps {
  // Props definition
}

export function ComponentName({ props }: ComponentNameProps) {
  // Component logic

  return (
    // JSX
  );
}
```

## 🔐 Authentication

### Mock Credentials (Development)

```
Email: demo@example.com
Password: password123
```

### Auth Flow

1. Login/Register → Get access & refresh tokens
2. Store tokens in localStorage
3. API client automatically adds Authorization header
4. Auto-refresh on 401 responses
5. Redirect to login on refresh failure

## 🎯 Features to Implement

### Core Features

- [ ] Authentication (Login/Register/Logout)
- [ ] Dashboard with statistics
- [ ] Expense CRUD operations
- [ ] Advanced filtering & search
- [ ] Category management
- [ ] Tag management
- [ ] Recurring expenses
- [ ] File attachments
- [ ] Export/Import data
- [ ] Analytics & reports

### Nice-to-Have Features

- [ ] Dark mode
- [ ] Multi-currency support
- [ ] Budget alerts
- [ ] Spending insights
- [ ] Mobile responsive design
- [ ] Offline support (PWA)

## 📚 API Documentation

The backend API documentation is comprehensive and covers all endpoints:

- Authentication (5 endpoints)
- Categories (11 endpoints)
- Tags (7 endpoints)
- Expenses (14 endpoints)
- Recurring Expenses (10 endpoints)
- Attachments (7 endpoints)

**Total: 54 API endpoints**

See backend documentation for complete API reference.

## 🧪 Testing Strategy

### Planned Testing Approach

1. **Unit Tests:** Component testing with Jest & React Testing Library
2. **Integration Tests:** API integration testing
3. **E2E Tests:** User flow testing with Playwright
4. **Type Safety:** TypeScript compilation checks

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Environment Variables for Production

Update `.env.local` or add `.env.production`:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.com/api
NEXT_PUBLIC_ENABLE_MOCK_API=false
```

## 📈 Performance Optimizations

- Next.js App Router for optimal performance
- React Query for efficient data caching
- Code splitting and lazy loading
- Image optimization with Next.js Image
- Tailwind CSS for minimal CSS bundle

## 🤝 Contributing

1. Follow the established code structure
2. Maintain type safety
3. Add constants instead of magic values
4. Write descriptive comments
5. Keep components focused and reusable

## 📄 License

MIT

## 🆘 Support

For issues or questions about the codebase:
- Check the type definitions in `src/types/`
- Review constants in `src/constants/`
- Refer to mock data in `src/mocks/` for examples

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TanStack Query](https://tanstack.com/query/latest)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
