# Quick Start Guide

## ✅ Installation Complete!

Your Next.js 16 project with React 19 has been successfully set up with all requested packages.

## 📦 Installed Packages

### ✅ Core (Requested)
- ✅ **Next.js 16.1.6** (React 19.2.3)
- ✅ **Tailwind CSS 4**
- ✅ **Shadcn UI** (with Radix UI components)
- ✅ **Zustand 5.0.10**
- ✅ **TanStack Query 5.90.20**
- ✅ **Zod 4.3.6**
- ✅ **Jest 30.2.0** & **React Testing Library 16.3.2**

### 🎁 Bonus (Auto-installed with Shadcn)
- **Lucide React** - Icon library
- **clsx** & **tailwind-merge** - Utility functions
- **class-variance-authority** - Component variants

## 🚀 Quick Commands

```bash
# Start development server
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Type check
npx tsc --noEmit

# Build for production
npm run build

# Lint code
npm run lint
```

## 📝 Example Usage

### 1. Using Zustand (State Management)

```typescript
// src/stores/counter.store.ts
import { create } from 'zustand'

interface CounterState {
  count: number
  increment: () => void
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}))

// In your component
import { useCounterStore } from '@/stores/counter.store'

export default function Counter() {
  const { count, increment } = useCounterStore()
  return <button onClick={increment}>Count: {count}</button>
}
```

### 2. Using Zod (Validation)

```typescript
// src/schemas/user.schema.ts
import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
})

export type User = z.infer<typeof userSchema>

// Usage
const result = userSchema.safeParse({ name: 'John', email: 'john@example.com' })
if (result.success) {
  console.log(result.data)
}
```

### 3. Using TanStack Query (Data Fetching)

```typescript
// src/app/layout.tsx
import { QueryProvider } from '@/providers/query-provider'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}

// In your component
import { useQuery } from '@tanstack/react-query'

export default function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch('/api/users')
      return res.json()
    },
  })

  if (isLoading) return <div>Loading...</div>
  return <div>{JSON.stringify(data)}</div>
}
```

### 4. Adding Shadcn Components

```bash
# Add a button component
npx shadcn@latest add button

# Add a card component
npx shadcn@latest add card

# Add a form component
npx shadcn@latest add form
```

### 5. Writing Tests

```typescript
// src/__tests__/example.test.tsx
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

function MyComponent() {
  return <h1>Hello World</h1>
}

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />)
    expect(screen.getByRole('heading')).toHaveTextContent('Hello World')
  })
})
```

## 🎯 Next Steps

1. **Start the dev server**: `npm run dev`
2. **Add Shadcn components**: `npx shadcn@latest add button`
3. **Create your first page**: Edit `src/app/page.tsx`
4. **Add state management**: Create stores in `src/stores/`
5. **Write tests**: Add tests in `src/__tests__/`

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Shadcn UI Components](https://ui.shadcn.com)
- [Zustand Guide](https://docs.pmnd.rs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zod Documentation](https://zod.dev)

## ✅ Verification

All systems are working:
- ✅ TypeScript compilation passed
- ✅ Jest tests passing (1/1)
- ✅ All dependencies installed
- ✅ Example files created

Happy coding! 🎉
