# 📚 Component Catalog

**Visual guide to all components built in the frontend**

---

## 🎨 Organisms (Complex UI Sections)

### **1. Navbar** ✅
**Location:** `src/components/ui/organisms/Navbar/`

**What it is:**
- Glass morphism pill-shaped navigation bar
- Logo, menu items, app store badges, login button
- Mobile hamburger menu

**Key Features:**
- 2px gradient border (white ends, faded middle)
- Dark grey glass background with 80px blur
- Logo and login button hug navbar edges
- Fully responsive with clamp() sizing

**Usage:**
```tsx
import { Navbar } from '@/components/ui/organisms/Navbar';

<Navbar onLoginClick={() => handleLogin()} />
```

**Props:**
- `onClose?` - Optional close handler
- `onLoginClick?` - Login button click handler
- `className?` - Additional CSS classes

---

### **2. HeroSection** ✅
**Location:** `src/components/ui/organisms/HeroSection/`

**What it is:**
- Reusable hero section with background image
- Optional navbar and login modal integration
- Centered content area with blur effects

**Key Features:**
- Background image with cover positioning
- Blur effect when modal opens
- Dark overlay with modal
- Flexible content (props or children)
- Smooth transitions

**Usage:**
```tsx
import { HeroSection } from '@/components/ui/organisms/HeroSection';

// Simple
<HeroSection
  backgroundImage="/bg.jpg"
  title="Welcome"
  subtitle="Your subtitle"
  showNavbar={true}
  showLoginModal={true}
/>

// Custom content
<HeroSection backgroundImage="/bg.jpg">
  <YourContent />
</HeroSection>
```

**Props:**
- `backgroundImage?` - URL of background image
- `title?` - Main heading
- `subtitle?` - Subheading
- `showNavbar?` - Show/hide navbar (default: true)
- `showLoginModal?` - Enable login (default: true)
- `children?` - Custom content
- `className?` - Additional classes

**Documentation:** See `HeroSection/README.md`

---

### **3. HeyFamSection** ✅
**Location:** `src/components/ui/organisms/HeyFamSection/`

**What it is:**
- "Hey FAM, Ready for Your Next Obsession?" section
- Platform filters, influencer cards carousel
- Horizontal scroll with navigation

**Key Features:**
- Shows exactly 4 cards per page (no cutoff)
- Platform filter buttons (YouTube, Instagram, Facebook, LinkedIn)
- Smooth carousel navigation with arrows
- Page indicators (dots)
- Responsive card sizing

**Usage:**
```tsx
import { HeyFamSection } from '@/components/ui/organisms/HeyFamSection';

<HeyFamSection />
```

**Props:**
- `className?` - Additional CSS classes

**Contains:**
- Orange "Platform wise Influencers" button
- Blue heading text
- PlatformFilter molecule
- 4+ InfluencerCards
- Navigation arrows

---

## 💼 Features (Business Logic Components)

### **1. OtpModal** ✅
**Location:** `src/components/features/auth/OtpModal/`

**What it is:**
- OTP-based authentication modal
- Phone number + OTP verification flow
- Gmail sign-in option

**Key Features:**
- Two-step flow (Send OTP → Verify OTP)
- Phone number input with country code
- 4-digit OTP input with auto-focus
- Paste support, keyboard navigation
- Loading states and error handling
- Glass morphism design

**Usage:**
```tsx
import { OtpModal } from '@/features/auth/OtpModal';

<OtpModal onClose={() => setShowModal(false)} />
```

**Props:**
- `onClose?` - Modal close handler

**Backend Integration:**
- Uses `authAPI.sendOTP(phone)`
- Uses `authAPI.verifyOTP(phone, otp)`

---

### **2. InfluencerCard** ✅
**Location:** `src/components/features/influencer/InfluencerCard/`

**What it is:**
- Vertical content card (TikTok/Instagram story style)
- Shows GIF/image/video with engagement metrics

**Key Features:**
- Responsive size: `clamp(400px, 70vh, 548px)` height
- Maintains 309:548 aspect ratio
- Play/pause and volume controls (top-left)
- Profile image, title, category tag
- Creator name
- Engagement metrics (likes, views) with icons
- Dark gradient overlay at bottom (164px)
- All fonts responsive with clamp()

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
  profileImage="/profile.jpg"
/>
```

**Props:**
- `mediaUrl` - GIF/image/video URL
- `mediaType?` - 'image' | 'gif' | 'video'
- `title` - Content title
- `category` - Category tag text
- `creatorName` - Creator's name
- `likes` - Number of likes
- `views` - Number of views
- `profileImage?` - Profile picture URL
- `className?` - Additional classes

**Icons Used:**
- `/play.png` - Play/pause control
- `/volume.png` - Volume control
- `/favorite.png` - Heart icon (likes)
- `/eye.png` - Eye icon (views)

---

## 🧩 Molecules (Simple Combinations)

### **1. PlatformFilter** ✅
**Location:** `src/components/ui/molecules/PlatformFilter/`

**What it is:**
- Platform selection buttons
- YouTube, Instagram, Facebook, LinkedIn

**Key Features:**
- Active state with orange border
- Color-coded per platform (YouTube = teal, others = white)
- Platform icons
- Hover effects

**Usage:**
```tsx
import { PlatformFilter } from '@/components/ui/molecules/PlatformFilter';

const [platform, setPlatform] = useState('youtube');

<PlatformFilter
  selectedPlatform={platform}
  onPlatformChange={setPlatform}
/>
```

**Props:**
- `selectedPlatform?` - Currently selected platform
- `onPlatformChange?` - Change handler
- `className?` - Additional classes

---

## ⚛️ Atoms (Basic UI Elements)

### **1. PillButton** ✅
**Location:** `src/components/ui/atoms/PillButton/`

**What it is:**
- Rounded pill-shaped button
- Variants: primary (orange), secondary (blue), outline

**Usage:**
```tsx
import { PillButton } from '@/components/ui/atoms/PillButton';

<PillButton variant="primary">
  Click Me
</PillButton>
```

**Props:**
- `variant?` - 'primary' | 'secondary' | 'outline'
- All standard button props

---

## 🎯 Component Usage Patterns

### **Pattern 1: Building a Page with Sections**

```tsx
import { HeroSection } from '@/components/ui/organisms/HeroSection';
import { HeyFamSection } from '@/components/ui/organisms/HeyFamSection';

export default function LandingPage() {
  return (
    <div className="w-full">
      <HeroSection
        backgroundImage="/hero.jpg"
        title="Welcome"
        showNavbar={true}
      />
      <HeyFamSection />
      {/* Add more sections */}
    </div>
  );
}
```

### **Pattern 2: Combining Components**

```tsx
import { Card } from '@/ui/atoms/Card';
import { Button } from '@/ui/atoms/Button';
import { InfluencerCard } from '@/features/influencer/InfluencerCard';

<Card>
  <InfluencerCard {...data} />
  <Button variant="primary">View Profile</Button>
</Card>
```

### **Pattern 3: Using Redux State**

```tsx
'use client';

import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated } from '@/store/slices/authSlice';

export const MyComponent = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const dispatch = useDispatch();

  return (
    <div>
      {isAuthenticated ? 'Logged In' : 'Please Login'}
    </div>
  );
};
```

---

## 📊 Component Hierarchy

```
Landing Page
│
├── HeroSection (Organism)
│   ├── Navbar (Organism)
│   │   ├── Logo (Image)
│   │   ├── Nav Links (Links)
│   │   ├── App Store Badges (Images)
│   │   └── PillButton (Atom) - Login
│   │
│   └── OtpModal (Feature)
│       ├── Input fields
│       ├── OTP boxes
│       └── PillButton (Atom) - Submit
│
└── HeyFamSection (Organism)
    ├── PillButton (Atom) - "Platform wise Influencers"
    ├── Heading (Typography)
    ├── PlatformFilter (Molecule)
    │   └── 4× Platform Buttons
    ├── Carousel Container
    │   └── 4+ InfluencerCard (Feature)
    │       ├── Media (GIF/Image)
    │       ├── Controls (play/volume icons)
    │       ├── Profile info
    │       └── Metrics (favorite/eye icons)
    └── Navigation Arrows
```

---

## 🎨 Design Specifications

### **Navbar:**
- Border: 2px gradient (white → faded → white)
- Background: Dark grey with 80px blur
- Height: `clamp(48px, 6vw, 60px)`
- Width: `clamp(95%, 90vw, 1400px)`

### **InfluencerCard:**
- Size: 309 × 548px (desktop), responsive with clamp
- Aspect ratio: 309:548 maintained
- Bottom gradient: 164px height
- Border radius: 16px (rounded-2xl)

### **HeyFamSection:**
- Cards per page: Exactly 4
- Card gap: 24px
- Container: Responsive width
- Formula: `width: calc((100% - 72px) / 4)` per card

### **Platform Filters:**
- YouTube: Dark teal (#0F4C5C) background
- Others: White background
- Active: Orange border
- Border radius: 100px (pill)

---

## 🔗 Path Aliases

Configure in `tsconfig.json`:
```json
{
  "@/*": ["./src/*"],
  "@/components/*": ["./src/components/*"],
  "@/ui/*": ["./src/components/ui/*"],
  "@/features/*": ["./src/components/features/*"],
  "@/store/*": ["./src/store/*"],
  "@/services/*": ["./src/services/*"],
  "@/utils/*": ["./src/utils/*"],
  "@/lib/*": ["./src/lib/*"]
}
```

**Usage:**
```tsx
import { Navbar } from '@/components/ui/organisms/Navbar';
import { cn } from '@/lib/utils';
import { authAPI } from '@/services/apiService';
```

---

## 🚀 Next Components to Build

### **High Priority Atoms:**
- [ ] Input (text, email, password)
- [ ] Typography (Heading, Text, Caption)
- [ ] Badge (status badges)
- [ ] Avatar (profile pictures)
- [ ] Icon (icon wrapper)

### **High Priority Molecules:**
- [ ] FormField (Label + Input + Error)
- [ ] Card (base card with variants)
- [ ] Modal (base modal)
- [ ] Select (dropdown)

### **High Priority Organisms:**
- [ ] Footer (page footer)
- [ ] Sidebar (navigation)
- [ ] Statistics Section (KPI cards)
- [ ] Category Grid (category cards)

### **High Priority Features:**
- [ ] LoginForm (full login form)
- [ ] SignupForm (signup flow)
- [ ] CreatorProfile (creator info)
- [ ] CampaignCard (campaign display)

---

## 📖 Resources

### **Internal Docs:**
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - How to build components
- [LANDING_PAGE_SETUP.md](./LANDING_PAGE_SETUP.md) - Landing page guide
- [HEY_FAM_SECTION_COMPLETE.md](./HEY_FAM_SECTION_COMPLETE.md) - Hey FAM section

### **Component READMEs:**
- `ui/organisms/HeroSection/README.md` - Hero section usage
- `ui/atoms/README.md` - Atoms guide

### **External:**
- [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 🎯 Summary

**What We Have:**
- 1 Atom, 1 Molecule, 3 Organisms, 2 Features
- Full Redux setup
- Complete responsive system
- All backend services integrated

**Architecture:**
- Atomic Design System
- Redux Toolkit (mandatory)
- TypeScript strict mode
- Mobile-first responsive

**Ready to:**
- Build new components
- Create pages
- Connect to backend
- Scale the application

---

**For detailed development instructions, see [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)**

