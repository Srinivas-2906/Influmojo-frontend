# 🚀 Influmojo Frontend - Development Guide

**Complete guide for building components in the new Atomic Design System architecture**

---

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Component Structure](#component-structure)
3. [Building New Components](#building-new-components)
4. [State Management](#state-management)
5. [Styling Guidelines](#styling-guidelines)
6. [Examples & Patterns](#examples--patterns)
7. [Development Workflow](#development-workflow)
8. [Best Practices](#best-practices)

---

## 🏗️ Architecture Overview

### **Atomic Design System**

We use **Atomic Design** to organize components from smallest to largest:

```
components/
├── ui/                          # Reusable UI library
│   ├── atoms/                   # Smallest building blocks
│   ├── molecules/               # Simple combinations
│   └── organisms/               # Complex combinations
├── features/                    # Feature-specific components
└── layouts/                     # Page layouts
```

### **Why Atomic Design?**
- ✅ **Scalable** - Easy to find and reuse components
- ✅ **Consistent** - Same patterns across the app
- ✅ **Maintainable** - Update once, affects all usage
- ✅ **Testable** - Isolated components are easier to test
- ✅ **Collaborative** - Clear structure for team

---

## 📦 Component Structure

### **Every Component Folder Has 3 Files:**

```
ComponentName/
├── ComponentName.tsx         # Component implementation
├── ComponentName.types.ts    # TypeScript interfaces
└── index.ts                  # Clean exports
```

### **Example: Button Component**

#### **1. Button.tsx** (Implementation)
```tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ButtonProps } from './Button.types';

export const Button = ({ 
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props 
}: ButtonProps) => {
  const variantClasses = {
    primary: 'figma-gradient-primary text-white',
    secondary: 'bg-tertiary text-white',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-3.5 text-sm',
    lg: 'px-12 py-4 text-base',
  };

  return (
    <button
      className={cn(
        'rounded-xl font-semibold transition-all duration-200',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
```

#### **2. Button.types.ts** (Types)
```tsx
export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
```

#### **3. index.ts** (Exports)
```tsx
export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';
```

---

## 🎨 Atomic Design Levels

### **Atoms** (`ui/atoms/`)
**Smallest UI elements - cannot be broken down further**

Examples:
- **Button** - Primary, secondary, outline variants
- **Input** - Text, email, password fields
- **Typography** - Heading, Text, Caption
- **Badge** - Status badges, chips
- **Avatar** - User profile pictures
- **Icon** - Icon wrapper
- **PillButton** ✅ (Already built)

**When to create an Atom:**
- Single UI element
- No internal components
- Highly reusable
- Represents one thing

---

### **Molecules** (`ui/molecules/`)
**Simple combinations of atoms**

Examples:
- **FormField** - Label + Input + Error message
- **Card** - Container with header, body, footer
- **Modal** - Overlay with content
- **Select** - Dropdown selector
- **SearchBar** - Input with search icon
- **PlatformFilter** ✅ (Already built - platform selection buttons)

**When to create a Molecule:**
- Combines 2-3 atoms
- Serves single purpose
- Reusable across features
- Simple logic

---

### **Organisms** (`ui/organisms/`)
**Complex combinations - full UI sections**

Examples:
- **Navbar** ✅ (Already built - glass morphism navbar)
- **HeroSection** ✅ (Already built - reusable hero with navbar + modal)
- **HeyFamSection** ✅ (Already built - influencer cards carousel)
- **Sidebar** - Navigation sidebar
- **Footer** - Page footer
- **Table** - Data table with sorting
- **Pagination** - Page navigation

**When to create an Organism:**
- Complete UI section
- Combines molecules + atoms
- Can stand alone
- Complex logic/state

---

### **Features** (`features/`)
**Feature-specific components - tied to business logic**

Examples organized by feature:

```
features/
├── auth/
│   ├── LoginForm/
│   ├── SignupForm/
│   ├── OtpModal/              ✅ Already built
│   └── ForgotPasswordForm/
│
├── influencer/
│   ├── InfluencerCard/        ✅ Already built
│   ├── PortfolioGallery/
│   └── PackageList/
│
├── brand/
│   ├── CampaignCard/
│   └── BrowseFilters/
│
├── cart/
│   ├── CartItem/
│   └── CartSummary/
│
└── shared/
    ├── EmptyState/
    └── LoadingState/
```

**When to create a Feature Component:**
- Specific to one feature
- Contains business logic
- Uses API calls
- May use Redux state

---

## 🛠️ Building New Components

### **Step-by-Step Guide:**

#### **Step 1: Determine Component Level**
Ask yourself:
- Is it a single UI element? → **Atom**
- Does it combine atoms? → **Molecule**
- Is it a full section? → **Organism**
- Is it feature-specific? → **Feature**

#### **Step 2: Create Folder Structure**
```bash
# Example: Creating a new Card atom
cd frontend/src/components/ui/atoms
mkdir Card
cd Card
```

#### **Step 3: Create 3 Required Files**

**File 1: Card.tsx**
```tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CardProps } from './Card.types';

export const Card = ({ className, children, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white shadow-soft p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
```

**File 2: Card.types.ts**
```tsx
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  // Add custom props here
}
```

**File 3: index.ts**
```tsx
export { Card } from './Card';
export type { CardProps } from './Card.types';
```

#### **Step 4: Use Path Aliases**
```tsx
// Import using aliases (configured in tsconfig.json)
import { Card } from '@/components/ui/atoms/Card';
import { Navbar } from '@/components/ui/organisms/Navbar';
import { OtpModal } from '@/features/auth/OtpModal';
```

---

## 🎯 Current Implementation Examples

### **Example 1: Navbar (Organism)**

**What we built:**
- Glass morphism pill-shaped navbar
- Logo, navigation items, app store badges, login button
- Mobile hamburger menu
- Gradient border effect
- Responsive design

**Files:**
```
ui/organisms/Navbar/
├── Navbar.tsx           # Component with all navbar logic
├── Navbar.types.ts      # Props interface
└── index.ts             # Exports
```

**Usage:**
```tsx
import { Navbar } from '@/components/ui/organisms/Navbar';

<Navbar onLoginClick={() => console.log('Login clicked')} />
```

**Key Features:**
- 2px gradient border (white ends, faded middle)
- Dark grey glass background with 80px blur
- Logo and login button hug edges
- Responsive with clamp() for all sizes

---

### **Example 2: InfluencerCard (Feature Component)**

**What we built:**
- Vertical content card (TikTok/Instagram story style)
- GIF/image/video support
- Play/pause and volume controls
- Profile info, category tag, engagement metrics
- Dark gradient overlay at bottom

**Files:**
```
features/influencer/InfluencerCard/
├── InfluencerCard.tsx         # Card with media and metrics
├── InfluencerCard.types.ts    # Props interface
└── index.ts                   # Exports
```

**Usage:**
```tsx
import { InfluencerCard } from '@/features/influencer/InfluencerCard';

<InfluencerCard
  mediaUrl="/card1.gif"
  mediaType="gif"
  title="Hey Whats UP"
  category="Education"
  creatorName="Alex Johnson"
  likes={125000}
  views={450000}
/>
```

**Key Features:**
- Responsive: `clamp(400px, 70vh, 548px)`
- All fonts use clamp() for scaling
- Real icons from assets (play.png, volume.png, favorite.png, eye.png)
- Bottom gradient: 164px from bottom, transparent → black
- Layout maintains on all screen sizes

---

### **Example 3: HeyFamSection (Organism)**

**What we built:**
- Complete section with heading, filters, cards, navigation
- Platform filter buttons (YouTube, Instagram, Facebook, LinkedIn)
- Horizontal scrollable carousel
- Page-based navigation (exactly 4 cards per page)
- Navigation arrows with disabled states

**Files:**
```
ui/organisms/HeyFamSection/
├── HeyFamSection.tsx          # Full section with carousel
├── HeyFamSection.types.ts     # Props interface
└── index.ts                   # Exports
```

**Usage:**
```tsx
import { HeyFamSection } from '@/components/ui/organisms/HeyFamSection';

<HeyFamSection />
```

**Key Features:**
- Shows exactly 4 cards (no cutoff)
- Responsive card sizing: `calc((100% - 72px) / 4)`
- Platform filtering with active states
- Smooth scroll navigation
- Page indicators (dots)

---

### **Example 4: HeroSection (Organism)**

**What we built:**
- Reusable hero section with background image
- Optional navbar and login modal
- Blur effects when modal opens
- Flexible content (props or children)

**Files:**
```
ui/organisms/HeroSection/
├── HeroSection.tsx            # Reusable hero
├── HeroSection.types.ts       # Props interface
├── index.ts                   # Exports
└── README.md                  # Component documentation
```

**Usage:**
```tsx
import { HeroSection } from '@/components/ui/organisms/HeroSection';

// Simple usage
<HeroSection
  backgroundImage="/bg.jpg"
  title="Welcome"
  subtitle="Your subtitle"
  showNavbar={true}
  showLoginModal={true}
/>

// Custom content
<HeroSection backgroundImage="/bg.jpg">
  <YourCustomContent />
</HeroSection>
```

---

## ⚡ State Management (MANDATORY: Redux Toolkit)

### **Redux is REQUIRED for:**
- Authentication state
- User profile
- Cart state
- Orders
- UI state (modals, toasts)

### **React Query for:**
- API data fetching
- Server state caching
- Mutations

### **Current Redux Slices:**

#### **1. authSlice** (`store/slices/authSlice.ts`)
```tsx
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated, setCredentials, logout } from '@/store/slices/authSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleLogin = () => {
    dispatch(setCredentials({
      token: 'abc123',
      role: 'brand'
    }));
  };
}
```

#### **2. userSlice** (`store/slices/userSlice.ts`)
```tsx
import { selectUserProfile, updateUserProfile } from '@/store/slices/userSlice';

const userProfile = useSelector(selectUserProfile);

dispatch(updateUserProfile({ name: 'New Name' }));
```

### **Creating New Slices:**

```tsx
// store/slices/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState {
  items: CartItem[];
  total: number;
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0 },
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      state.items.push(action.payload);
    },
  },
});

export const { addItem } = cartSlice.actions;
export default cartSlice.reducer;
```

Then add to `rootReducer.ts`:
```tsx
import cartReducer from './slices/cartSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  cart: cartReducer,  // ← Add new slice
});
```

---

## 🎨 Styling Guidelines

### **1. Use Tailwind Utilities (Primary)**
```tsx
<div className="flex items-center gap-4 p-6 rounded-2xl bg-white">
  Content
</div>
```

### **2. Design Tokens (From tailwind.config.js)**

**Colors:**
```tsx
bg-primary        // #FFFFFF (White)
bg-secondary      // #F37135 (Orange)
bg-tertiary       // #20536D (Dark Blue/Teal)
text-textDark     // #1A1D1F (Almost black)
text-textGray     // #6B7280 (Gray)
bg-chipBlue       // #aad6f3 (Light blue)
bg-chipYellow     // #ffd365 (Light yellow)
```

**Gradients:**
```tsx
className="figma-gradient-primary"  // Orange gradient
className="figma-gradient-secondary" // Blue gradient
```

**Fonts:**
```tsx
font-poppins      // Default font (400, 500, 600, 700)
font-alice        // Serif font (for special headings)
```

**Shadows & Radius:**
```tsx
shadow-soft       // 0 2px 8px rgba(0,0,0,0.05)
shadow-medium     // 0 4px 12px rgba(0,0,0,0.1)
rounded-xl        // 16px
rounded-2xl       // 24px
```

### **3. Responsive Design (Mobile-First)**

**Use clamp() for fluid sizing:**
```tsx
// Font sizes
style={{ fontSize: 'clamp(14px, 2vw, 18px)' }}

// Spacing
style={{ padding: 'clamp(12px, 2vh, 24px)' }}

// Dimensions
style={{ width: 'clamp(300px, 80vw, 1200px)' }}
```

**Or use Tailwind breakpoints:**
```tsx
className="text-sm md:text-base lg:text-lg"
className="p-4 md:p-6 lg:p-8"
```

### **4. Use cn() Utility for Class Merging**
```tsx
import { cn } from '@/lib/utils';

className={cn(
  'base-classes',
  variant === 'primary' && 'primary-classes',
  isActive && 'active-classes',
  className  // Allow prop override
)}
```

---

## 🔨 Building New Components - Step by Step

### **Scenario: Build a "StatCard" Molecule**

#### **Step 1: Create Component Folder**
```bash
cd frontend/src/components/ui/molecules
mkdir StatCard
cd StatCard
```

#### **Step 2: Create StatCard.tsx**
```tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { StatCardProps } from './StatCard.types';

export const StatCard = ({ 
  label,
  value,
  icon,
  color = 'primary',
  className 
}: StatCardProps) => {
  const colorClasses = {
    primary: 'text-secondary',
    secondary: 'text-tertiary',
    success: 'text-green-500',
  };

  return (
    <div className={cn(
      'rounded-2xl bg-white p-6 shadow-soft',
      'flex flex-col items-center gap-4',
      className
    )}>
      {icon && <div className="text-4xl">{icon}</div>}
      <div className="text-center">
        <p className={cn('text-3xl font-bold', colorClasses[color])}>
          {value}
        </p>
        <p className="text-sm text-textGray mt-2">
          {label}
        </p>
      </div>
    </div>
  );
};
```

#### **Step 3: Create StatCard.types.ts**
```tsx
export type StatCardColor = 'primary' | 'secondary' | 'success';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: StatCardColor;
  className?: string;
}
```

#### **Step 4: Create index.ts**
```tsx
export { StatCard } from './StatCard';
export type { StatCardProps, StatCardColor } from './StatCard.types';
```

#### **Step 5: Use the Component**
```tsx
import { StatCard } from '@/components/ui/molecules/StatCard';

<StatCard
  label="Total Influencers"
  value="10K+"
  icon="👥"
  color="primary"
/>
```

---

## 📐 Component Patterns We Use

### **Pattern 1: Responsive Sizing with clamp()**

**Card Height:**
```tsx
style={{ height: 'clamp(400px, 70vh, 548px)' }}
// Min: 400px, Preferred: 70vh, Max: 548px
```

**Font Size:**
```tsx
style={{ fontSize: 'clamp(11px, 1.8vh, 13px)' }}
// Min: 11px, Preferred: 1.8vh, Max: 13px
```

**Icon Size:**
```tsx
style={{ width: 'clamp(18px, 3vh, 24px)' }}
// Min: 18px, Preferred: 3vh, Max: 24px
```

### **Pattern 2: Glass Morphism Effect**

```tsx
<div
  className="rounded-[100px]"
  style={{
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(50px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  }}
>
  Content
</div>
```

### **Pattern 3: Gradient Borders**

```tsx
<div className="relative">
  {/* Main container */}
  <div className="rounded-[100px] bg-gray-800">
    Content
  </div>
  
  {/* Gradient border overlay */}
  <div
    className="absolute inset-0 rounded-[100px] pointer-events-none"
    style={{
      background: 'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,1) 100%)',
      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
      maskComposite: 'exclude',
      padding: '2px',
    }}
  />
</div>
```

### **Pattern 4: Horizontal Scrollable Carousel**

```tsx
const scrollContainerRef = useRef<HTMLDivElement>(null);

<div
  ref={scrollContainerRef}
  className="flex gap-6 overflow-hidden scrollbar-hide"
>
  {items.map(item => (
    <div style={{ width: 'calc((100% - 72px) / 4)' }}>
      <Card data={item} />
    </div>
  ))}
</div>

// Navigation
const scroll = (direction: 'left' | 'right') => {
  const container = scrollContainerRef.current;
  if (container) {
    const scrollAmount = container.offsetWidth;
    container.scrollTo({
      left: direction === 'left' 
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount,
      behavior: 'smooth',
    });
  }
};
```

### **Pattern 5: Absolute Positioning for Overlays**

```tsx
<div className="relative">
  {/* Base content */}
  <img src="/image.jpg" />
  
  {/* Top overlay */}
  <div className="absolute top-4 left-4 z-10">
    <Controls />
  </div>
  
  {/* Bottom overlay */}
  <div className="absolute bottom-0 left-0 right-0 z-20">
    <Info />
  </div>
</div>
```

---

## 🗂️ File Organization

### **Complete Structure:**
```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (public)/          # Public routes (landing, pricing)
│   │   ├── (auth)/            # Auth routes (login, signup)
│   │   ├── (brand)/           # Brand dashboard
│   │   ├── (creator)/         # Creator dashboard
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── providers.tsx      # Redux + React Query providers
│   │   └── globals.css        # Global styles
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── atoms/         # Button, Input, Typography, PillButton
│   │   │   ├── molecules/     # FormField, Card, PlatformFilter
│   │   │   └── organisms/     # Navbar, HeroSection, HeyFamSection
│   │   ├── features/          # auth/, influencer/, brand/, cart/
│   │   └── layouts/           # Page layouts
│   │
│   ├── store/                 # Redux Toolkit (MANDATORY)
│   │   ├── index.ts           # Store config with persist
│   │   ├── rootReducer.ts     # Combine reducers
│   │   └── slices/            # authSlice, userSlice, etc.
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── ui/                # useModal, useToast
│   │   ├── features/          # useAuth, useCart
│   │   └── common/            # useDebounce, etc.
│   │
│   ├── services/              # API integrations
│   │   ├── api/               # API services
│   │   └── integrations/      # Third-party services
│   │
│   ├── lib/                   # Third-party configs
│   │   └── utils.ts           # cn() utility
│   │
│   ├── utils/                 # Helper functions
│   ├── types/                 # TypeScript types
│   ├── config/                # App configuration
│   └── styles/                # Additional styles
│
└── public/                    # Static assets
    ├── assets/                # Images, icons, fonts
    ├── card1.gif              # Content media
    ├── play.png, volume.png   # UI icons
    └── favorite.png, eye.png  # Engagement icons
```

---

## 🔄 Development Workflow

### **1. Before Starting:**
```bash
cd frontend
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
```

### **2. Start Dev Server:**
```bash
npm run dev
```

### **3. Build Component:**
- Create folder in correct location (atoms/molecules/organisms/features)
- Create 3 files (Component.tsx, Component.types.ts, index.ts)
- Implement with TypeScript
- Use design tokens from tailwind.config
- Make it responsive

### **4. Test Component:**
```bash
# Visit component in browser
http://localhost:3000/your-test-page

# Check TypeScript
npm run typecheck

# Check linting
npm run lint
```

### **5. Commit & Push:**
```bash
git add .
git commit -m "feat: add StatCard molecule component"
git push -u origin feature/your-feature-name
```

---

## 📝 Code Standards

### **1. Always Use Named Exports**
```tsx
// ❌ BAD - Default export
export default function Button() { }

// ✅ GOOD - Named export
export const Button = () => { }
```

### **2. Props Must End with 'Props'**
```tsx
// ✅ GOOD
interface ButtonProps { }
interface NavbarProps { }
```

### **3. Use 'use client' for Interactive Components**
```tsx
'use client';  // ← Add at top of file

export const Button = () => { }
```

### **4. TypeScript Strict Mode**
```tsx
// ❌ BAD - Any types
const data: any = ...

// ✅ GOOD - Proper types
const data: User = ...
```

### **5. Async/Await over .then()**
```tsx
// ❌ BAD
fetchData().then(data => ...).catch(error => ...)

// ✅ GOOD
try {
  const data = await fetchData();
} catch (error) {
  console.error(error);
}
```

---

## 🎯 Real-World Examples from Our Codebase

### **Example: Building a New Page**

```tsx
// app/(public)/pricing/page.tsx
'use client';

import { HeroSection } from '@/components/ui/organisms/HeroSection';
import { PricingCards } from '@/features/pricing/PricingCards';

export default function PricingPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/assets/pricing-hero.jpg"
        title="Simple, Transparent Pricing"
        subtitle="Choose the plan that's right for you"
        showNavbar={true}
        showLoginModal={true}
      />
      
      <section className="py-16 bg-white">
        <PricingCards />
      </section>
    </>
  );
}
```

### **Example: Using Multiple Components Together**

```tsx
import { Card } from '@/ui/atoms/Card';
import { Button } from '@/ui/atoms/Button';
import { StatCard } from '@/ui/molecules/StatCard';

<div className="grid grid-cols-3 gap-4">
  <StatCard label="Influencers" value="10K+" icon="👥" />
  <StatCard label="Campaigns" value="15K+" icon="📢" />
  <StatCard label="Earnings" value="35Cr+" icon="💰" />
</div>
```

---

## 🚀 Quick Reference Commands

```bash
# Development
npm run dev              # Start dev server (port 3000)
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run typecheck        # TypeScript check

# Git Workflow
git checkout -b feature/component-name    # Create feature branch
git add .                                 # Stage changes
git commit -m "feat: add component"       # Commit with convention
git push -u origin feature/component-name # Push branch
```

---

## 📚 Key Files to Know

### **Configuration:**
- `package.json` - Dependencies (Redux Toolkit ⭐ mandatory)
- `tsconfig.json` - TypeScript with path aliases
- `tailwind.config.js` - Design tokens (colors, fonts, etc.)
- `next.config.js` - Next.js configuration

### **Core App Files:**
- `app/layout.tsx` - Root layout with fonts
- `app/providers.tsx` - Redux + React Query providers
- `app/globals.css` - Global styles and utilities

### **Utilities:**
- `lib/utils.ts` - `cn()` function for class merging
- `config/colors.ts` - Color constants
- `config/env.ts` - Environment variables

---

## ✅ Checklist for New Components

Before creating a component, ask:
- [ ] Is this truly reusable?
- [ ] What level is it? (atom/molecule/organism/feature)
- [ ] Does it follow our naming conventions?
- [ ] Does it use TypeScript?
- [ ] Does it use named exports?
- [ ] Does it use design tokens?
- [ ] Is it responsive?
- [ ] Does it need Redux? (use it!)
- [ ] Have I created all 3 files?

---

## 🎓 Learning Path

### **For New Developers:**

#### **Week 1: Understand Structure**
1. Read this guide
2. Explore existing components
3. Understand Atomic Design
4. Learn Redux basics

#### **Week 2: Build Atoms**
1. Start with simple atoms (Badge, Icon, Label)
2. Follow the 3-file pattern
3. Use design tokens
4. Make it responsive

#### **Week 3: Build Molecules**
1. Combine atoms into molecules
2. Add simple logic
3. Use TypeScript properly

#### **Week 4: Build Features**
1. Create feature-specific components
2. Connect to Redux
3. Use React Query for API calls
4. Build complete features

---

## 💡 Pro Tips

### **1. Start Small, Build Up**
```
Badge (atom) → 
  FormField (molecule) → 
    LoginForm (feature) → 
      LoginPage (page)
```

### **2. Copy Existing Patterns**
Look at existing components:
- Navbar - for glass morphism
- InfluencerCard - for overlays and positioning
- HeyFamSection - for carousels
- HeroSection - for reusable sections

### **3. Use VS Code Snippets**
Create snippets for faster development:
- Component boilerplate
- Types file
- Index file

### **4. Test Responsiveness**
```bash
# Test in browser DevTools
- Mobile: 375px
- Tablet: 768px
- Laptop: 1366px
- Desktop: 1920px
```

### **5. Use React DevTools**
- Inspect component tree
- Check Redux state
- Debug props

---

## 🐛 Common Issues & Solutions

### **Issue: Component not found**
```bash
# Check import path
import { Component } from '@/components/ui/atoms/Component';  # Correct
import { Component } from '../components/Component';          # Wrong
```

### **Issue: Styles not applying**
```tsx
// Use cn() to merge classes
import { cn } from '@/lib/utils';
className={cn('base-classes', dynamicClasses, className)}
```

### **Issue: Redux state not persisting**
```tsx
// Check rootReducer.ts whitelist
whitelist: ['auth', 'user', 'cart'],  // Add your slice here
```

### **Issue: Image not loading**
```tsx
// Use Next.js Image for optimization
import Image from 'next/image';
<Image src="/image.jpg" alt="..." width={300} height={200} />

// Or regular img for GIFs
<img src="/card1.gif" alt="..." />
```

---

## 📖 Additional Resources

### **Documentation Files:**
- `frontend/README.md` - Main project README
- `frontend/LANDING_PAGE_SETUP.md` - Landing page guide
- `frontend/HEY_FAM_SECTION_COMPLETE.md` - Hey FAM section docs
- `frontend/src/components/ui/atoms/README.md` - Atoms guide
- `frontend/src/components/ui/organisms/HeroSection/README.md` - Hero docs

### **Root Documentation:**
- `FRONTEND_SETUP_COMPLETE.md` - Complete setup guide
- `PROJECT_STRUCTURE_VISUAL.md` - Visual structure
- `WEBAPP_V2_STRUCTURE_PLAN.md` - Architecture plan

### **External Resources:**
- [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🎉 Summary

### **What We've Built So Far:**

✅ **Atoms:**
- PillButton

✅ **Molecules:**
- PlatformFilter

✅ **Organisms:**
- Navbar (glass morphism with gradient border)
- HeroSection (reusable hero with navbar + modal)
- HeyFamSection (influencer carousel)

✅ **Features:**
- auth/OtpModal (authentication)
- influencer/InfluencerCard (content cards)

✅ **Pages:**
- Landing page (hero + Hey FAM section)
- Hey FAM demo page

✅ **Infrastructure:**
- Redux store with auth & user slices
- React Query setup
- All services & utils copied from legacy
- Complete responsive system

---

## 🚀 Next Steps for Development

### **Immediate Priorities:**
1. Build more atoms (Input, Typography, Badge, Avatar)
2. Build molecules (Card, FormField, Modal base)
3. Build more organisms (Footer, Sidebar, Table)
4. Build feature components (LoginForm, SignupForm)
5. Build remaining pages (About, Pricing, Dashboards)

### **For Each New Component:**
1. Determine component level (atom/molecule/organism/feature)
2. Create 3-file structure
3. Use TypeScript
4. Use design tokens
5. Make it responsive
6. Use Redux if needed
7. Document usage
8. Test on multiple screens

---

**Happy Coding! 🎨✨**

For questions or help, refer to this guide and existing component examples.

**Remember:** 
- Use Redux Toolkit (mandatory)
- Follow Atomic Design
- Use named exports
- Make it responsive
- Keep it type-safe

