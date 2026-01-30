# Video Creator Project

A modern Next.js 16 application with React 19, built with TypeScript and a comprehensive tech stack.

## 🚀 Tech Stack

### Core Framework
- **Next.js 16.1.6** - React framework with App Router
- **React 19.2.3** - Latest React with concurrent features
- **TypeScript 5** - Type-safe development

### UI & Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **Shadcn UI** - Re-usable component library built on Radix UI
- **Radix UI** - Unstyled, accessible components (included with Shadcn)
- **Lucide React** - Beautiful icon library

### State Management & Data Fetching
- **Zustand 5.0.10** - Lightweight state management
- **TanStack Query 5.90.20** - Powerful data synchronization

### Validation & Utilities
- **Zod 4.3.6** - TypeScript-first schema validation
- **clsx & tailwind-merge** - Utility for conditional class names

### Testing
- **Jest 30.2.0** - JavaScript testing framework
- **React Testing Library 16.3.2** - React component testing
- **@testing-library/jest-dom** - Custom Jest matchers
- **@testing-library/user-event** - User interaction simulation

## 📦 Installation

The project is already set up with all dependencies installed. If you need to reinstall:

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test:watch
```

## 🏗️ Building

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## 📝 Type Checking

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

## 🎨 Code Quality

Run ESLint:

```bash
npm run lint
```

## 📁 Project Structure

```
video-creator/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/             # Utility functions
│   ├── stores/          # Zustand stores
│   ├── schemas/         # Zod validation schemas
│   ├── providers/       # React context providers
│   └── __tests__/       # Jest test files
├── public/              # Static assets
├── jest.config.ts       # Jest configuration
├── jest.setup.ts        # Jest setup file
├── components.json      # Shadcn UI configuration
└── tsconfig.json        # TypeScript configuration
```

## 📚 Example Files

The project includes example files to help you get started:

- **`src/stores/counter.store.ts`** - Example Zustand store
- **`src/schemas/user.schema.ts`** - Example Zod schema
- **`src/providers/query-provider.tsx`** - TanStack Query setup
- **`src/__tests__/example.test.tsx`** - Example Jest test

## 🎯 Next Steps

1. **Add Shadcn Components**: Use `npx shadcn@latest add [component-name]` to add UI components
2. **Configure TanStack Query**: Wrap your app with `QueryProvider` in `layout.tsx`
3. **Create Stores**: Add Zustand stores in `src/stores/`
4. **Define Schemas**: Create Zod schemas in `src/schemas/`
5. **Write Tests**: Add tests in `src/__tests__/`

## 📖 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn UI](https://ui.shadcn.com)
- [Zustand](https://docs.pmnd.rs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zod](https://zod.dev)
- [Jest](https://jestjs.io)
- [React Testing Library](https://testing-library.com/react)

## ⚠️ Important Notes

- **Never run** `npx supabase db push` or `supabase db push` commands
- **Always run** `npx tsc --noEmit` after making changes to verify types

---

Built with ❤️ using Next.js 16 and React 19
