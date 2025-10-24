# Influmojo Frontend

Built with **Next.js 14**, **Redux Toolkit**, and **Atomic Design System**.

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (public)/          # Public routes
│   │   ├── (auth)/            # Authentication routes
│   │   ├── (onboarding)/      # Onboarding flows
│   │   ├── (brand)/           # Brand dashboard
│   │   ├── (creator)/         # Creator dashboard
│   │   └── api/               # API routes
│   │
│   ├── components/
│   │   ├── ui/                # Atomic Design System
│   │   │   ├── atoms/         # Basic building blocks
│   │   │   ├── molecules/     # Simple combinations
│   │   │   └── organisms/     # Complex combinations
│   │   ├── features/          # Feature-specific components
│   │   └── layouts/           # Page layouts
│   │
│   ├── store/                 # Redux Toolkit
│   │   ├── slices/            # Redux slices
│   │   └── types/             # Store types
│   │
│   ├── hooks/                 # Custom React hooks
│   ├── services/              # API services
│   ├── utils/                 # Helper functions
│   ├── types/                 # TypeScript types
│   ├── config/                # Configuration
│   └── lib/                   # Third-party integrations
│
├── public/                    # Static assets
└── ...config files
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.template .env.local
# Edit .env.local with your values

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📝 Development Guidelines

### State Management
- **MANDATORY:** Use Redux Toolkit for all state management
- Use React Query for server state and API caching
- Redux slices in `src/store/slices/`
- Custom hooks in `src/hooks/features/`

### Component Structure
Each component follows this pattern:
```
ComponentName/
├── ComponentName.tsx       # Component implementation
├── ComponentName.types.ts  # TypeScript interfaces
├── index.ts                # Clean exports
└── README.md              # Usage docs (optional)
```

### Code Standards
- TypeScript strict mode enabled
- Use named exports (not default exports)
- Props interfaces must end with 'Props' suffix
- Use async/await over .then()
- Mobile-first responsive design

## 🎨 Atomic Design System

### Atoms (Basic UI elements)
- Button, Input, Label, Badge, Avatar, Icon, etc.
- Location: `src/components/ui/atoms/`

### Molecules (Simple combinations)
- FormField, Card, Modal, Select, Dropdown, etc.
- Location: `src/components/ui/molecules/`

### Organisms (Complex combinations)
- Navbar, Sidebar, Table, Pagination, etc.
- Location: `src/components/ui/organisms/`

### Features (Feature-specific)
- auth, creator, brand, cart, orders, chat, etc.
- Location: `src/components/features/`

## 📦 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **State Management:** Redux Toolkit ⭐
- **Server State:** React Query
- **Styling:** Tailwind CSS
- **Type Safety:** TypeScript
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## 🔧 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check
```

## 📚 Documentation

- Component documentation: See individual component README files
- State management: See `src/store/README.md`
- API services: See `src/services/README.md`

## 🤝 Contributing

1. Follow Atomic Design System structure
2. Use Redux Toolkit for state management
3. Write TypeScript (strict mode)
4. Mobile-first responsive design
5. Add types for all props and functions

---

**Old webapp is preserved in the `webapp/` directory for reference.**

