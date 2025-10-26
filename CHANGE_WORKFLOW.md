# 🔄 Frontend Change Workflow

**MANDATORY: Always follow this workflow before making ANY changes**

---

## ⚠️ Critical Rule

**NEVER make changes without first understanding the ENTIRE frontend structure and context.**

---

## 📋 Pre-Change Checklist

### **Step 1: Read Core Documentation** ✅

Before touching ANY code, read these files in order:

1. **`DEVELOPMENT_GUIDE.md`** - Complete development guide
   - Architecture overview
   - Component structure
   - State management rules
   - Styling guidelines
   - Examples & patterns

2. **`RESPONSIVE_DESIGN_STRATEGY.md`** - Responsive patterns
   - Viewport unit conversion
   - clamp() usage
   - Responsive formulas
   - Real examples

3. **`README.md`** - Project overview
   - Quick start
   - Tech stack
   - Available scripts

### **Step 2: Understand Current Structure** ✅

Explore the codebase systematically:

```bash
# 1. Check overall structure
frontend/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/        # Atomic Design System
│   ├── store/            # Redux Toolkit
│   ├── services/         # API integrations
│   ├── utils/            # Helper functions
│   ├── types/            # TypeScript definitions
│   ├── config/           # Configuration
│   └── lib/              # Third-party configs
```

### **Step 3: Identify Component Level** ✅

Determine where your change belongs:

- **Atom?** → `src/components/ui/atoms/`
- **Molecule?** → `src/components/ui/molecules/`
- **Organism?** → `src/components/ui/organisms/`
- **Feature?** → `src/components/features/[feature-name]/`

### **Step 4: Review Similar Components** ✅

Look at existing components for patterns:

```bash
# Example: Building a new card component
# 1. Check existing cards
ls src/components/ui/molecules/
ls src/components/features/influencer/

# 2. Read their implementation
cat src/components/features/influencer/InfluencerCard/InfluencerCard.tsx
cat src/components/features/influencer/InfluencerCard/InfluencerCard.types.ts
cat src/components/features/influencer/InfluencerCard/index.ts

# 3. Understand the patterns
# - How do they use Redux?
# - How do they handle responsive design?
# - What props do they accept?
# - How do they structure types?
```

### **Step 5: Check Redux Slices** ✅

If your component needs state:

```bash
# Check existing slices
ls src/store/slices/

# Read relevant slices
cat src/store/slices/authSlice.ts
cat src/store/slices/userSlice.ts

# Understand the pattern
# - How are actions defined?
# - How are selectors created?
# - What's the state structure?
```

### **Step 6: Check Services** ✅

If your component needs API calls:

```bash
# Check existing services
ls src/services/

# Read relevant service
cat src/services/apiService.ts

# Understand the pattern
# - How are API calls structured?
# - How is error handling done?
# - What's the response format?
```

---

## 🎯 Making the Change

### **1. Create Feature Branch**

```bash
cd frontend
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
```

### **2. Follow 3-File Pattern**

Every component MUST have:

```
ComponentName/
├── ComponentName.tsx         # Implementation
├── ComponentName.types.ts    # TypeScript interfaces
└── index.ts                  # Clean exports
```

### **3. Use Redux for State** (MANDATORY)

```typescript
// ✅ GOOD - Use Redux
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated } from '@/store/slices/authSlice';

// ❌ BAD - Don't use Context API
const [state, setState] = useState(); // Only for local UI state
```

### **4. Use Responsive Design**

```typescript
// ✅ GOOD - Use clamp()
style={{
  width: 'clamp(300px, 34.03vw, 490px)',
  fontSize: 'clamp(11px, 1.8vh, 13px)',
}}

// ❌ BAD - Fixed pixels
style={{ width: '490px', fontSize: '13px' }}
```

### **5. Use Named Exports**

```typescript
// ✅ GOOD
export const Button = () => { };

// ❌ BAD
export default function Button() { };
```

### **6. Use Path Aliases**

```typescript
// ✅ GOOD
import { Button } from '@/components/ui/atoms/Button';
import { selectUser } from '@/store/slices/userSlice';

// ❌ BAD
import { Button } from '../../../components/ui/Button';
```

---

## 🔍 Context Gathering Commands

### **Quick Structure Overview**

```bash
# See all components
tree src/components/ -L 3

# See all atoms
ls src/components/ui/atoms/

# See all molecules
ls src/components/ui/molecules/

# See all organisms
ls src/components/ui/organisms/

# See all features
ls src/components/features/
```

### **Check Redux Store**

```bash
# See all slices
ls src/store/slices/

# Read store configuration
cat src/store/index.ts
cat src/store/rootReducer.ts
```

### **Check Services**

```bash
# See all services
ls src/services/

# Check API service
cat src/services/apiService.ts
```

### **Check Utils**

```bash
# See all utils
ls src/utils/

# Check specific util
cat src/utils/currency.ts
```

---

## 📊 Decision Matrix

### **Where Should My Component Go?**

| Component Type | Location | Example |
|---------------|----------|---------|
| Single UI element | `ui/atoms/` | Button, Input, Badge |
| Simple combination | `ui/molecules/` | FormField, Card, Modal |
| Complex section | `ui/organisms/` | Navbar, Footer, Table |
| Feature-specific | `features/[feature]/` | LoginForm, InfluencerCard |

### **Do I Need Redux?**

| State Type | Use | Example |
|------------|-----|---------|
| Auth state | ✅ Redux | Login, logout, token |
| User profile | ✅ Redux | Name, email, role |
| Cart | ✅ Redux | Items, total |
| UI state | ✅ Redux | Modals, toasts |
| Server data | ⚠️ React Query | API responses |
| Local UI | ❌ useState | Is open, is active |

### **How Do I Make It Responsive?**

| Element Type | Use | Example |
|--------------|-----|---------|
| Width | `clamp(min, vw, max)` | `clamp(300px, 34.03vw, 490px)` |
| Height | `clamp(min, vh, max)` | `clamp(400px, 70vh, 548px)` |
| Font size | `clamp(min, vh, max)` | `clamp(11px, 1.8vh, 13px)` |
| Spacing | `clamp(min, vw/vh, max)` | `clamp(8px, 1.5vh, 12px)` |

---

## ✅ Final Checklist

Before committing your changes:

- [ ] Read DEVELOPMENT_GUIDE.md
- [ ] Read RESPONSIVE_DESIGN_STRATEGY.md
- [ ] Understood existing component structure
- [ ] Checked similar components for patterns
- [ ] Used Redux for state (if needed)
- [ ] Used responsive design (clamp())
- [ ] Used named exports
- [ ] Used path aliases (@/components, @/store)
- [ ] Followed 3-file component pattern
- [ ] TypeScript strict mode
- [ ] Mobile-first approach
- [ ] Tested on multiple screen sizes

---

## 🚨 Common Mistakes to Avoid

### **❌ Mistake 1: Not Reading Documentation**
```bash
# DON'T do this
# Just start coding without reading guides

# DO THIS
# Read DEVELOPMENT_GUIDE.md first
```

### **❌ Mistake 2: Wrong Component Level**
```bash
# DON'T put a simple button in organisms/
# DON'T put a complex navbar in atoms/

# DO THIS
# Button → atoms/
# Navbar → organisms/
```

### **❌ Mistake 3: Not Using Redux**
```typescript
// DON'T use useState for auth state
const [isLoggedIn, setIsLoggedIn] = useState(false);

// DO THIS - Use Redux
const isLoggedIn = useSelector(selectIsAuthenticated);
```

### **❌ Mistake 4: Fixed Pixels**
```typescript
// DON'T use fixed pixels
style={{ width: '490px', fontSize: '13px' }}

// DO THIS - Use clamp()
style={{ 
  width: 'clamp(300px, 34.03vw, 490px)',
  fontSize: 'clamp(11px, 1.8vh, 13px)'
}}
```

### **❌ Mistake 5: Default Exports**
```typescript
// DON'T use default exports
export default function Button() { }

// DO THIS - Use named exports
export const Button = () => { }
```

---

## 📚 Reference Files

Always refer to these files:

1. **`DEVELOPMENT_GUIDE.md`** - Complete development guide
2. **`RESPONSIVE_DESIGN_STRATEGY.md`** - Responsive patterns
3. **`README.md`** - Project overview
4. **`tailwind.config.js`** - Design tokens
5. **`tsconfig.json`** - Path aliases
6. **`src/store/index.ts`** - Redux setup
7. **`src/app/providers.tsx`** - Providers setup

---

## 🎯 Summary

**Before making ANY change:**

1. ✅ Read documentation
2. ✅ Understand structure
3. ✅ Check similar components
4. ✅ Follow patterns
5. ✅ Use Redux for state
6. ✅ Use responsive design
7. ✅ Use named exports
8. ✅ Test thoroughly

**This workflow ensures:**
- ✅ Consistency across codebase
- ✅ No breaking changes
- ✅ Proper component placement
- ✅ Responsive design
- ✅ Type safety
- ✅ Maintainable code

---

**Remember: Understanding the context FIRST saves time and prevents mistakes!** 🚀

