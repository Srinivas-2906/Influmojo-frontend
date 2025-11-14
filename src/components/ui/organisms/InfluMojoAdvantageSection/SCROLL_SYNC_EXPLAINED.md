# InfluMojo Advantage Section - Scroll Synchronization Explained

## What Should Happen

### Initial State (Scroll = 0%)
- **Icon 1**: Centered at intersection (249px from left, centered vertically on horizontal line)
- **Icon 2**: 144px to the right of intersection (at 249 + 144 = 393px)
- **Slide 1**: Fully visible in the slides container
- **Slide 2**: Hidden below (144px down from slide 1)

### As You Scroll (Scroll 0% → 100%)
- **Icons container**: Moves LEFT by `-144px * progress`
  - At 0%: `x = 0px` (icon 1 at intersection)
  - At 50%: `x = -72px` (icon 1 moved left 72px, icon 2 moved left 72px)
  - At 100%: `x = -144px` (icon 1 moved left 144px, icon 2 NOW at intersection)

- **Slides container**: Moves UP by `-144px * progress`
  - At 0%: `y = 0px` (slide 1 visible)
  - At 50%: `y = -72px` (slide 1 half-gone, slide 2 half-visible)
  - At 100%: `y = -144px` (slide 1 fully gone, slide 2 fully visible)

### Final State (Scroll = 100%)
- **Icon 2**: EXACTLY at intersection point (249px)
- **Slide 2**: FULLY visible
- **Section unpins**: User can continue scrolling to next section

---

## Code Structure - What Goes Where

### 1. **Layout Structure** (`return` statement)

```
<section> (containerRef)
  <div> (max-w-1440px, centered)
    
    Header
      - "I am a Brand" button
      - "The InfluMojo Advantage" heading
    
    Subheading
      - "Collaborate in Seconds."
    
    Main Content (relative positioning)
      - Vertical Line (absolute, at 249px from left)
      - Slides Container (overflow-hidden, height: 144px)
        - slidesRef (moves up on scroll)
          - Slide 1 (height: 144px)
          - Slide 2 (height: 144px)
      
      - Timeline Section (height: 70px)
        - Horizontal Line (centered vertically)
        - Vertical Line Extension (connects to horizontal)
        - Icons Container (iconsRef, moves left on scroll)
          - Icon 1 (50px circle)
          - Icon 2 (50px circle, 144px gap from icon 1)
    
    CTA Buttons
```

### 2. **Animation Logic** (`useLayoutEffect`)

```javascript
// Step 1: Calculate distance
const totalDistance = (stepCount - 1) * ICON_SPACING; // 144px

// Step 2: Reset positions
gsap.set([icons, slides], { x: 0, y: 0 });

// Step 3: Create timeline with ScrollTrigger
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: container,
    start: 'top top',        // When section top hits viewport top
    end: '+=150%',           // Scroll distance: 150% viewport height
    scrub: 1,                // Smooth scroll linking
    pin: true,               // Section sticks during scroll
  }
});

// Step 4: Animate both elements
tl.to(icons, { x: -144px, ease: 'none' }, 0);  // Start at position 0
tl.to(slides, { y: -144px, ease: 'none' }, 0); // Start at position 0
```

### 3. **Key Measurements**

```javascript
const ICON_SIZE = 50;          // Icon diameter
const ICON_SPACING = 144;      // Distance between icon centers
const INTERSECTION_LEFT = 249; // Where vertical/horizontal lines meet
const SLIDE_HEIGHT = 144;      // Height of each slide (MUST = ICON_SPACING)
```

### 4. **Icon Positioning**

```javascript
// Icons container positioning:
paddingLeft: INTERSECTION_LEFT - ICON_SIZE / 2
// = 249 - 25 = 224px
// This centers the first icon at 249px (intersection)

// Gap between icons:
gap: ICON_SPACING (144px)
// So icon 2 center is at: 249 + 144 = 393px

// Animation moves container -144px left
// Icon 2 ends at: 393 - 144 = 249px ✅ (intersection!)
```

---

## Debugging Steps

### 1. Check Initial Positioning
Open browser DevTools Console and run:
```javascript
const icons = document.querySelector('[ref*="icons"]');
const rect = icons.getBoundingClientRect();
console.log('Icons container left:', rect.left);
// First icon center should be at 249px (INTERSECTION_LEFT)
```

### 2. Check Animation Progress
Scroll through the section and check console logs (added in onUpdate).
Both `iconsX` and `slidesY` should be equal at every scroll position.

### 3. Enable Scroll Markers
Uncomment `markers: true` in ScrollTrigger to see:
- Green line: Start of scroll trigger
- Red line: End of scroll trigger
- Purple box: Pinned section

### 4. Verify Icon 2 Position at End
When scroll reaches 100%, icon 2 should be exactly at:
- Left: `249px` (intersection)
- Should be centered on horizontal line

---

## Common Issues & Fixes

### Issue: Icon 2 doesn't reach intersection
**Possible causes:**
1. Initial positioning wrong (icon 1 not at intersection)
2. Animation distance too short (< 144px)
3. Section unpins before animation completes

**Fix:**
- Check `paddingLeft` calculation
- Verify `totalDistance = 144px`
- Increase `end` value (e.g., `+=200%`)

### Issue: Slides not in sync with icons
**Possible causes:**
1. Different animation distances
2. Different start positions
3. Different scroll progress

**Fix:**
- Ensure both use `totalDistance` (144px)
- Both start at timeline position `0`
- Both use `ease: 'none'`

### Issue: Section unpins too early
**Fix:**
- Increase `end` value (more scroll distance)
- Ensure animation completes at progress 1.0

---

## Expected Behavior Summary

✅ **Icon 1**: Starts at intersection, moves left as you scroll
✅ **Icon 2**: Starts 144px right, moves left to reach intersection at scroll 100%
✅ **Slide 1**: Starts visible, moves up as you scroll
✅ **Slide 2**: Starts hidden, moves up to become visible at scroll 100%
✅ **Synchronization**: Icon 2 reaches intersection EXACTLY when slide 2 is fully visible
✅ **Section pinning**: Stays pinned until animation completes, then unpins

---

## Test Checklist

- [ ] Icon 1 starts exactly at intersection (249px)
- [ ] Icon 2 starts 144px to the right (393px)
- [ ] When scrolling, icons move left smoothly
- [ ] When scrolling, slides move up smoothly
- [ ] At scroll 100%, icon 2 is at intersection (249px)
- [ ] At scroll 100%, slide 2 is fully visible
- [ ] Icons and slides move at the same speed (synchronized)
- [ ] Section unpins only after animation completes

