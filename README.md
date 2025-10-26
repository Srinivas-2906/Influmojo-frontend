# Influmojo Frontend

> **Modern frontend built with Atomic Design System, Redux Toolkit, and Next.js 14**  
> **Updated: New landing page with navbar, sections, and optimized responsive design**

🎨 **Atomic Design** | ⚡ **Redux Toolkit** | 📱 **Responsive** | 🎯 **Type-Safe**

---

## 📚 Documentation

- **[🔄 Change Workflow](./CHANGE_WORKFLOW.md)** - ⚠️ **MANDATORY: Read this before making ANY changes**
- **[📖 Development Guide](./DEVELOPMENT_GUIDE.md)** - Complete guide for building components
- **[📱 Responsive Design Strategy](./RESPONSIVE_DESIGN_STRATEGY.md)** - Responsive patterns and formulas
- **[🎯 Landing Page Setup](./LANDING_PAGE_SETUP.md)** - Landing page implementation
- **[🎨 Hey FAM Section](./HEY_FAM_SECTION_COMPLETE.md)** - Influencer cards section
- **[🏛️ Component Guides](./src/components/ui/)** - Individual component docs

---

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

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Setup environment (optional)
# Copy .env.template to .env.local and add your values

# 4. Run development server
npm run dev
```

**Visit:** [http://localhost:3000](http://localhost:3000)

### Project URLs
- `/` - Redirects to landing
- `/landing` - Main landing page with hero + Hey FAM section
- `/hey-fam-demo` - Demo of influencer cards section

---

## ✨ What's Built

### **Organisms (Complex UI Sections):**
- ✅ **Navbar** - Glass morphism navbar with gradient border
- ✅ **HeroSection** - Reusable hero with background, navbar, login
- ✅ **HeyFamSection** - Influencer cards carousel with pagination

### **Features (Business Logic Components):**
- ✅ **OtpModal** - Authentication with OTP flow
- ✅ **InfluencerCard** - Vertical content card with metrics

### **Molecules (Simple Combinations):**
- ✅ **PlatformFilter** - Platform selection buttons

### **Atoms (Basic UI):**
- ✅ **PillButton** - Rounded pill-shaped button

### **Infrastructure:**
- ✅ **Redux Store** - Auth & user state management
- ✅ **React Query** - API data fetching setup
- ✅ **Services** - All backend integrations (copied from legacy)
- ✅ **Utils** - Helper functions (formatting, validation, etc.)
- ✅ **Types** - TypeScript definitions

---

## 🎨 Design System

### Colors
```css
primary:    #ffffff  /* White */
secondary:  #f37135  /* Orange */
tertiary:   #20536d  /* Dark Blue/Teal */
textDark:   #1A1D1F  /* Almost Black */
textGray:   #6B7280  /* Gray */
chipBlue:   #aad6f3  /* Light Blue */
chipYellow: #ffd365  /* Light Yellow */
```

### Typography
- **Primary:** Poppins (400, 500, 600, 700)
- **Secondary:** Alice (400, italic)

### Spacing & Effects
- **Border Radius:** 16px (xl), 24px (2xl), 100px (pill)
- **Shadows:** soft, medium
- **Gradients:** Primary (orange), Secondary (blue)

---

## 🚀 Getting Started

## 📝 Development Guidelines

### **🔴 MANDATORY: Redux Toolkit**
All state management MUST use Redux Toolkit:
- ✅ Auth state, user profile, cart, orders, UI state
- ✅ Redux slices in `src/store/slices/`
- ✅ Custom hooks in `src/hooks/features/`
- ❌ NO Context API for complex state
- ❌ NO Zustand, MobX, or other state managers

Use React Query for:
- ✅ Server state and API caching
- ✅ Data fetching and mutations

### **Component Pattern (3-File Structure)**
Every component MUST have these 3 files:
```
ComponentName/
├── ComponentName.tsx       # Implementation
├── ComponentName.types.ts  # TypeScript types
└── index.ts                # Clean exports
```

### **Code Standards**
- ✅ TypeScript strict mode enabled
- ✅ Use **named exports** (NOT default exports)
- ✅ Props interfaces must end with **'Props'** suffix
- ✅ Use **async/await** over .then()
- ✅ **Mobile-first** responsive design
- ✅ Use **'use client'** for interactive components
- ✅ Use **clamp()** for responsive sizing

### **Responsive Design**
```tsx
// Use clamp() for fluid sizing
style={{ fontSize: 'clamp(12px, 2vw, 16px)' }}
style={{ padding: 'clamp(8px, 2vh, 16px)' }}

// Or Tailwind breakpoints
className="text-sm md:text-base lg:text-lg"
```

---

## 📖 For New Developers

### **Start Here:**
1. **⚠️ FIRST:** Read **[CHANGE_WORKFLOW.md](./CHANGE_WORKFLOW.md)** - Mandatory workflow before making ANY changes
2. Read **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - Complete development guide
3. Read **[RESPONSIVE_DESIGN_STRATEGY.md](./RESPONSIVE_DESIGN_STRATEGY.md)** - Responsive patterns
4. Explore existing components in `src/components/`
5. Check component README files for usage examples
6. Follow the 3-file component pattern
7. Use design tokens from `tailwind.config.js`

### **Building Your First Component:**
See the [Development Guide](./DEVELOPMENT_GUIDE.md) for step-by-step instructions.

### **Component Examples:**
- **Navbar** - Glass morphism, gradient borders, responsive
- **InfluencerCard** - Media cards, overlays, metrics
- **HeyFamSection** - Carousels, pagination, filtering
- **HeroSection** - Reusable hero sections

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

