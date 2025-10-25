# HeroSection Organism

Reusable hero section component with background image, navbar, and optional login modal.

## 📦 Location
`frontend/src/components/ui/organisms/HeroSection/`

## 🎯 Purpose
A flexible hero section that can be used across multiple pages with customizable content, background, and features.

## 📐 Props

```typescript
interface HeroSectionProps {
  backgroundImage?: string;      // URL of background image
  title?: string;                // Main heading text
  subtitle?: string;             // Subtitle/description text
  showNavbar?: boolean;          // Show/hide navbar (default: true)
  showLoginModal?: boolean;      // Enable login functionality (default: true)
  className?: string;            // Additional CSS classes
  children?: React.ReactNode;    // Custom content in center
}
```

## 🚀 Usage Examples

### Example 1: Landing Page (Full Features)
```tsx
import { HeroSection } from '@/components/ui/organisms/HeroSection';

<HeroSection
  backgroundImage="https://example.com/hero-bg.jpg"
  title="Welcome to Influmojo"
  subtitle="Connect. Create. Collaborate."
  showNavbar={true}
  showLoginModal={true}
/>
```

### Example 2: Custom Content with Buttons
```tsx
<HeroSection
  backgroundImage="/assets/hero-brand.jpg"
  showNavbar={true}
  showLoginModal={true}
>
  <h1 className="text-6xl font-bold text-white mb-4">
    Connect. Create. Collaborate.
  </h1>
  <p className="text-xl text-white mb-8">
    Where Brands and Influencers Grow Together
  </p>
  <div className="flex gap-4">
    <button className="px-8 py-3 bg-secondary rounded-xl text-white">
      Join as Influencer
    </button>
    <button className="px-8 py-3 border-2 border-white rounded-xl text-white">
      Join as Brand
    </button>
  </div>
</HeroSection>
```

### Example 3: Simple Hero (No Login)
```tsx
<HeroSection
  backgroundImage="/assets/about-hero.jpg"
  title="About Influmojo"
  subtitle="India's First Tech-Enabled Influencer Marketing Platform"
  showNavbar={true}
  showLoginModal={false}
/>
```

### Example 4: Hero Without Navbar
```tsx
<HeroSection
  backgroundImage="/assets/profile-cover.jpg"
  title="Creator Profile"
  showNavbar={false}
  showLoginModal={false}
/>
```

### Example 5: Minimal Hero (Only Background)
```tsx
<HeroSection
  backgroundImage="/assets/pattern.jpg"
  showNavbar={false}
  showLoginModal={false}
>
  {/* Your custom content here */}
  <div className="custom-hero-content">
    <h2>Custom Content</h2>
  </div>
</HeroSection>
```

## ✨ Features

### Built-in Features:
- ✅ **Responsive background image** with cover positioning
- ✅ **Glass morphism navbar** (optional)
- ✅ **OTP login modal** integration (optional)
- ✅ **Blur effect** when modal opens
- ✅ **Dark overlay** when modal active
- ✅ **Centered content** area
- ✅ **Full viewport height** (min-h-screen)
- ✅ **Custom children** support
- ✅ **Smooth transitions** for blur effects

### Customization Options:
- Background image URL
- Title and subtitle text
- Show/hide navbar
- Enable/disable login functionality
- Custom content via children
- Additional CSS classes

## 🎨 Default Styling

### Background:
- Full screen cover
- Centered positioning
- Blur effect when modal opens (25px)
- Scale effect when modal opens (1.1x)

### Content Area:
- Centered vertically and horizontally
- White text color
- Responsive font sizes
- 80% opacity on subtitle

### Navbar:
- Glass morphism design
- Gradient border
- Responsive pill shape
- Login button (if enabled)

### Modal:
- OTP authentication flow
- Dark overlay backdrop
- Blur background effect
- Phone number + OTP verification

## 🔧 Customization Tips

### Change Background Color (No Image):
```tsx
<HeroSection
  className="bg-gradient-to-br from-blue-500 to-purple-600"
  title="Your Title"
  showNavbar={true}
  showLoginModal={false}
/>
```

### Custom Text Styling:
```tsx
<HeroSection backgroundImage="/bg.jpg">
  <h1 className="text-7xl font-bold text-secondary mb-4">
    Custom Styled Title
  </h1>
  <p className="text-2xl text-white/90">
    Your custom subtitle
  </p>
</HeroSection>
```

### Shorter Height:
```tsx
<HeroSection
  className="min-h-[60vh]"  // Shorter hero
  backgroundImage="/bg.jpg"
  title="Compact Hero"
/>
```

## 📱 Responsive Behavior

### Desktop (1920px+):
- Full height hero
- Large title (6xl)
- Large subtitle (2xl)
- Full navbar visible

### Laptop (1366px):
- Full height hero
- Medium title (5xl)
- Medium subtitle (xl)
- Navbar adapts

### Tablet (768px):
- Full height hero
- Medium title (4xl)
- Standard subtitle (lg)
- Navbar with hamburger

### Mobile (375px):
- Full height hero
- Small title (4xl)
- Small subtitle (lg)
- Mobile navbar

## 🎯 Use Cases

1. **Landing Page** - Main hero with login
2. **About Page** - Hero with company info
3. **Brand Dashboard** - Hero with welcome message
4. **Creator Profile** - Hero as cover photo
5. **Campaign Page** - Hero with campaign visual
6. **Any page** - Flexible hero section

## 🔗 Related Components

- **Navbar** - Glass morphism navbar (included)
- **OtpModal** - Authentication modal (included)
- **HeyFamSection** - Can be placed below hero

## 📝 Notes

- Hero section is full viewport height by default
- Background image should be high quality (1920x1080+)
- Title and subtitle are optional (can use children instead)
- Navbar and login modal can be disabled independently
- Smooth transitions for blur effects (300ms)
- All content is vertically and horizontally centered

## 🚀 Quick Start

```tsx
// Minimal usage
<HeroSection
  backgroundImage="/your-image.jpg"
  title="Your Title"
  subtitle="Your Subtitle"
/>

// Full control
<HeroSection
  backgroundImage="/bg.jpg"
  showNavbar={true}
  showLoginModal={true}
>
  <YourCustomContent />
</HeroSection>
```

---

**Component Type:** Organism  
**Dependencies:** Navbar, OtpModal  
**Atomic Design Level:** Complex combination of organisms and features

