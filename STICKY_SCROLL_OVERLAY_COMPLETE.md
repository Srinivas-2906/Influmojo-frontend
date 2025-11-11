# Sticky Scroll Overlay Implementation - Complete Documentation

## Overview
This document details the **Sticky Scroll Overlay** pattern implemented for the "How It Works" section on the Signup Influencer page. This interactive scroll experience creates a layered, sticky animation where multiple sections overlay each other as the user scrolls.

---

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Key Concepts & Terminology](#key-concepts--terminology)
3. [Component Structure](#component-structure)
4. [Implementation Details](#implementation-details)
5. [Animation Timing](#animation-timing)
6. [Responsive Design](#responsive-design)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### Pattern: Sticky Scroll Overlay
A scroll-driven animation pattern where multiple sections are absolutely positioned within a single sticky container. As the user scrolls, sections slide up from below and overlay previous sections, creating a layered, interactive storytelling experience.

### Technology Stack
- **Framework**: Next.js 14+ (App Router)
- **Animation Library**: Framer Motion
- **Styling**: Tailwind CSS + Inline Styles
- **TypeScript**: Strict mode enabled

### File Structure
```
src/components/ui/organisms/
├── HowItWorksScrollContainer/
│   ├── HowItWorksScrollContainer.tsx       # Main orchestrator
│   ├── HowItWorksScrollContainer.types.ts  # TypeScript definitions
│   └── index.ts                             # Barrel export
├── HowItWorksSection/                       # Step 1 component
├── HowItWorksStep2Section/                  # Step 2 component
├── HowItWorksStep3Section/                  # Step 3 component
└── AppDownloadSection/                      # Final overlay section
```

---

## Key Concepts & Terminology

### Sticky Positioning
**Definition**: CSS `position: sticky` creates a hybrid between relative and fixed positioning. The element is treated as relative until it reaches a specified scroll threshold, then it becomes fixed.

**Critical Requirements**:
- Parent must NOT have `overflow: hidden`, `overflow: auto`, or `overflow: scroll`
- Must specify `top`, `bottom`, `left`, or `right` value
- Parent must have defined height for scroll space

### Scroll Progress
**scrollYProgress**: A Framer Motion value (0-1) representing how far the user has scrolled through a target element.
- `0` = Start of scroll
- `1` = End of scroll

**Usage**:
```typescript
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ['start start', 'end end']
});
```

### Transform Mapping
**useTransform**: Maps scroll progress to animation values (opacity, position, scale, etc.)

**Example**:
```typescript
const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
// At 0% scroll: opacity = 0
// At 50% scroll: opacity = 1
// At 100% scroll: opacity = 0
```

### Z-Index Stacking
**Purpose**: Controls which section appears on top during overlays.
- Higher z-index = appears on top
- Each successive section needs higher z-index

**Implementation**:
```
Step 1: z-index: 1 (bottom layer)
Step 2: z-index: 2 (middle layer)
Step 3: z-index: 3 (higher layer)
AppDownload: z-index: 4 (top layer)
```

### Viewport Height (vh)
**Definition**: CSS unit where `1vh = 1% of viewport height`
- `100vh` = full screen height
- `250vh` = 2.5x screen height (used for scroll space)

### Clamp Function
**Purpose**: Responsive sizing that stays within min/max bounds

**Syntax**: `clamp(min, preferred, max)`

**Example**: `clamp(450px, 70.83vh, 544px)`
- Minimum: 450px
- Preferred: 70.83% of viewport height
- Maximum: 544px

---

## Component Structure

### HowItWorksScrollContainer
**Role**: Orchestrator component that manages the sticky overlay sequence.

**Key Responsibilities**:
1. Creates scroll space (250vh container)
2. Provides sticky viewport (100vh sticky container)
3. Manages scroll-to-animation mapping
4. Stacks sections with proper z-index
5. Accepts `nextSection` prop for additional overlays

**Props**:
```typescript
interface HowItWorksScrollContainerProps {
  className?: string;           // Additional styling
  nextSection?: ReactNode;      // Optional section to overlay last
}
```

### Section Components (Steps 1-3, AppDownload)
**Shared Characteristics**:
- Fixed height: `clamp(450px, 70.83vh, 544px)`
- Background: `#F8F4E880` (cream with 50% opacity)
- Overflow: `hidden`
- Content: Centered using flexbox

---

## Implementation Details

### Container Structure
```typescript
<div ref={containerRef}>                    // Scroll tracking target
  <div style={{ height: '250vh' }}>        // Scroll space
    <div style={{ 
      position: 'sticky',                   // Sticky container
      top: 0,
      height: '100vh' 
    }}>
      {/* All sections absolutely positioned here */}
    </div>
  </div>
</div>
```

### Section Layout Pattern
```typescript
<motion.div style={{
  position: 'absolute',      // Overlay positioning
  inset: 0,                  // Fill sticky container
  zIndex: N,                 // Stacking order
  opacity: opacityTransform, // Fade animation
  y: yTransform,             // Slide animation
  display: 'flex',           // Center content
  alignItems: 'center',
  justifyContent: 'center'
}}>
  <SectionComponent />
</motion.div>
```

### Animation Values

#### Step 1 (Base Layer)
```typescript
// No fade, always visible until Step 2 overlays
const step1Opacity = useTransform(scrollYProgress, [0, 0.30], [1, 1]);
// No y-transform (stays in place)
```

#### Step 2 (Slides from below)
```typescript
// Fades in from 0→1 at 18%
const step2Opacity = useTransform(scrollYProgress, [0, 0.18], [0, 1]);
// Slides from 100% below to 0 (in place) between 18-30%
const step2Y = useTransform(scrollYProgress, [0.18, 0.30], ['100%', '0%']);
```

#### Step 3 (Slides from below)
```typescript
// Fades in from 0→1 at 48%
const step3Opacity = useTransform(scrollYProgress, [0, 0.48], [0, 1]);
// Slides from 100% below to 0 between 48-60%
const step3Y = useTransform(scrollYProgress, [0.48, 0.60], ['100%', '0%']);
```

#### AppDownload (Final overlay)
```typescript
// Fades in from 0→1 at 80%
const nextSectionOpacity = useTransform(scrollYProgress, [0, 0.80], [0, 1]);
// Slides from 100% below to 0 between 80-92%
const nextSectionY = useTransform(scrollYProgress, [0.80, 0.92], ['100%', '0%']);
```

---

## Animation Timing

### Scroll Space Allocation
- **Total Height**: `250vh` (2.5x viewport)
- **Purpose**: Provides enough scroll distance for 4 sections with sticky pauses

### Timing Breakdown
| Section | Slide In | Fully Visible | Stays Sticky | Next Begins |
|---------|----------|---------------|--------------|-------------|
| Step 1  | 0%       | 0%            | 0-20%        | 18%         |
| Step 2  | 18-30%   | 30%           | 30-45%       | 48%         |
| Step 3  | 48-60%   | 60%           | 60-75%       | 80%         |
| AppDownload | 80-92% | 92%        | 92-100%      | -           |

### Timing Philosophy
1. **Overlap Start**: New section starts sliding in slightly before previous fades
2. **Sticky Duration**: Each section stays visible for ~15-20% of scroll progress
3. **Smooth Transitions**: 10-15% scroll range for slide animations
4. **No Fade Out**: Sections remain at full opacity (only slide animations)

---

## Responsive Design

### Height Calculation
```typescript
height: 'clamp(450px, 70.83vh, 544px)'
```
- **Mobile (< 768px)**: Likely 450px (minimum)
- **Tablet (768px)**: 544px (70.83% of 768px)
- **Desktop (> 768px)**: 544px (maximum)

### Why 70.83vh?
`544 / 768 = 0.7083` (calculated from design at 768px viewport height)

### Gap Management
```typescript
// Page-level negative margin to reduce gap after sticky scroll
marginTop: '-20vh'
```
Pulls the next section up into remaining scroll space.

### Spacing Variables
```typescript
// Section margin
mt-[clamp(24px, 3.65vh, 28px)]  // Between Benefits and How It Works

// Content padding
paddingTop: 'clamp(50px, 7.81vh, 60px)'
paddingBottom: 'clamp(50px, 7.81vh, 60px)'
```

---

## Best Practices

### DO ✅
1. **Use semantic percentages** for scroll timing (easier to reason about)
2. **Test on multiple screen sizes** (especially mobile)
3. **Provide enough sticky duration** (at least 15% of scroll progress)
4. **Match section heights** for consistent overlay experience
5. **Use z-index incrementally** (1, 2, 3, 4...)
6. **Add flexbox centering** to ensure content alignment

### DON'T ❌
1. **Don't use `overflow: hidden` on sticky parents** (breaks sticky positioning)
2. **Don't make scroll space too short** (feels rushed, less than 150vh)
3. **Don't overlap fade-ins** (causes flickering/confusion)
4. **Don't use fixed pixel heights** (breaks responsiveness)
5. **Don't forget z-index hierarchy** (causes wrong stacking order)
6. **Don't use default exports** (breaks project conventions)

### Performance Optimization
```typescript
// Use motion.div only when needed (opacity/transform animations)
// Static sections can use regular div
<motion.div />  // ✅ For animated sections
<div />         // ✅ For static wrappers
```

---

## Troubleshooting

### Issue: Sticky Not Working
**Symptoms**: Sections scroll normally instead of sticking

**Causes & Fixes**:
1. **Parent has overflow property**
   ```typescript
   // ❌ BAD
   <div style={{ overflowX: 'hidden' }}>
   
   // ✅ GOOD
   <div style={{ overflowX: 'clip' }}>
   ```

2. **Missing top/bottom value**
   ```typescript
   // ❌ BAD
   position: 'sticky'
   
   // ✅ GOOD
   position: 'sticky',
   top: 0
   ```

3. **No scroll space in parent**
   ```typescript
   // ❌ BAD
   <div>  // Auto height
   
   // ✅ GOOD
   <div style={{ height: '250vh' }}>
   ```

### Issue: Sections Overlapping Incorrectly
**Symptoms**: Wrong section appears on top

**Fix**: Check z-index order
```typescript
// Must be ascending: 1, 2, 3, 4...
zIndex: 1  // Step 1 (bottom)
zIndex: 2  // Step 2
zIndex: 3  // Step 3
zIndex: 4  // AppDownload (top)
```

### Issue: Sections Not Aligned
**Symptoms**: Sections appear at different vertical positions

**Fix**: Add flexbox centering to motion wrappers
```typescript
display: 'flex',
alignItems: 'center',
justifyContent: 'center'
```

### Issue: Animation Too Fast/Slow
**Symptoms**: Transitions feel rushed or sluggish

**Fix**: Adjust scroll height
```typescript
// Slower (more scroll needed)
height: '300vh'  // Slower transitions

// Faster (less scroll needed)
height: '200vh'  // Faster transitions
```

### Issue: Large Gap After Last Section
**Symptoms**: White space after AppDownload section

**Fixes**:
1. **Reduce total scroll height**
   ```typescript
   height: '250vh' → '220vh'
   ```

2. **Complete animation closer to end**
   ```typescript
   // From 95% → 98%
   useTransform(scrollYProgress, [0.80, 0.98], ['100%', '0%'])
   ```

3. **Use negative margin on next section**
   ```typescript
   marginTop: '-20vh'
   ```

---

## Code Examples

### Basic Implementation
```typescript
'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const StickyScrollExample = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Section 1 animations
  const section1Opacity = useTransform(scrollYProgress, [0, 0.3], [1, 1]);
  
  // Section 2 animations
  const section2Opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const section2Y = useTransform(scrollYProgress, [0.2, 0.35], ['100%', '0%']);

  return (
    <div ref={containerRef}>
      <div style={{ height: '200vh' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh' }}>
          {/* Section 1 */}
          <motion.div style={{ 
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            opacity: section1Opacity 
          }}>
            <Section1Content />
          </motion.div>
          
          {/* Section 2 */}
          <motion.div style={{ 
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            opacity: section2Opacity,
            y: section2Y
          }}>
            <Section2Content />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
```

### Adding New Overlay Section
```typescript
// 1. Add animation values
const section4Opacity = useTransform(scrollYProgress, [0, 0.70], [0, 1]);
const section4Y = useTransform(scrollYProgress, [0.70, 0.85], ['100%', '0%']);

// 2. Increase scroll height
<div style={{ height: '300vh' }}>  // Was 250vh

// 3. Add motion.div with higher z-index
<motion.div style={{
  position: 'absolute',
  inset: 0,
  zIndex: 5,  // Higher than previous sections
  opacity: section4Opacity,
  y: section4Y
}}>
  <Section4Content />
</motion.div>
```

---

## Related Documentation
- [RESPONSIVE_DESIGN_STRATEGY.md](./RESPONSIVE_DESIGN_STRATEGY.md) - Responsive patterns
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - General development guidelines
- [COMPONENT_CATALOG.md](./COMPONENT_CATALOG.md) - Component patterns

---

## Version History
- **v1.0** (Current) - Initial implementation with 4-section overlay
  - Step 1, Step 2, Step 3, AppDownload
  - No fade-out animations
  - 250vh scroll space
  - Centered content alignment

---

## Glossary

| Term | Definition |
|------|------------|
| **Sticky Container** | The `100vh` container with `position: sticky` that holds all sections |
| **Scroll Space** | The tall parent container (e.g., `250vh`) that provides scrolling room |
| **Overlay** | When a section slides up and covers the previous section |
| **Scroll Progress** | 0-1 value representing scroll position through an element |
| **Transform** | Mapping scroll progress to CSS properties (opacity, y, scale, etc.) |
| **Z-Index Stacking** | CSS property controlling which elements appear on top |
| **Viewport Units (vh)** | CSS units relative to viewport height (1vh = 1% of screen height) |
| **Clamp** | CSS function for responsive sizing with min/max bounds |
| **Motion Value** | Framer Motion animated value that updates on scroll |
| **Inset** | CSS shorthand for `top: 0; right: 0; bottom: 0; left: 0` |

---

## Support & Questions
For questions or issues with the sticky scroll overlay pattern, refer to:
1. This documentation
2. Framer Motion docs: https://www.framer.com/motion/
3. CSS Sticky reference: https://developer.mozilla.org/en-US/docs/Web/CSS/position

---

**Last Updated**: 2025-11-11  
**Maintained By**: Development Team  
**Status**: ✅ Production Ready

