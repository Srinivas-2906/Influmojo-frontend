# Signup Influencer Page - Complete Documentation

## 📋 Overview

The Signup Influencer Page is a dedicated, full-page signup flow for influencers featuring a two-column layout with marketing content and a dynamic form/OTP verification card.

---

## 🎯 Page Structure

### **Route**
- **Path:** `/signup-influencer`
- **Location:** `frontend/src/app/(public)/signup-influencer/page.tsx`
- **Type:** Client-side rendered page (`'use client'`)

### **Layout**
- **Background:** Full-page gradient image (`signup background.png`) with dark overlay (#00000033)
- **Navbar:** Fixed at top (reused from landing page)
- **Hero Section:** Two-column grid layout
  - **Left Column:** Marketing content (text + CTA button)
  - **Right Column:** Dynamic form (Signup → OTP Verification)

---

## 🎨 Visual Design

### **Background Specifications**
```css
background-image: url('/assets/media/images/signup background.png');
width: 1438px;
height: 738px;
overlay: #00000033 (20% black overlay)
```

### **Typography**
- **Primary Font:** Roboto (400, 500, 600, 700)
- **Headline Font:** Roboto Serif (700)
- **Form Font:** Poppins (400, 500, 600)

---

## 📐 Left Column - Marketing Content

### **1. Headline 1**
```tsx
"Influencer, Let's Light Up Your Mojo!"
Font: Roboto, Medium (500)
Size: clamp(16px, 2.98vh, 22px)  // 22px at Figma (738vh)
Color: #F8F4E8 (white)
Line Height: 100%
```

### **2. Main Heading**
```tsx
"Verified Gigs.
Real Brands.
Zero Hassle."
Font: Roboto Serif, Bold (700)
Size: clamp(32px, 7.32vh, 54px)  // 54px at Figma
Color: #F8F4E8 (white)
Line Height: 100%
Layout: 3 lines (each phrase on separate line)
```

### **3. Tagline**
```tsx
"Find trusted collaborations that actually value your work,
no DMs, no delays, no drama."
Font: Roboto, Medium (500)
Size: clamp(14px, 2.44vh, 18px)  // 18px at Figma
Color: #F8F4E8 (white)
Line Height: 150%
Max Width: 455px
```

### **4. CTA Button**
```tsx
"Explore Live Campaigns"
Width: clamp(240px, 19.47vw, 280px)  // 280px at 1438vw
Height: clamp(45px, 6.91vh, 51px)    // 51px at 738vh
Background: #F37135 (orange)
Border: 1.5px solid #FFFFFF
Border Radius: 100px (pill shape)
Font: Roboto, SemiBold (600)
Font Size: clamp(14px, 2.17vh, 16px)
Color: #FFFFFF
```

---

## 📱 Right Column - Dynamic Forms

### **Component 1: SignupForm**
**Location:** `frontend/src/components/features/auth/SignupForm/`

#### **Card Styling**
```css
max-width: 500px;
border-radius: 20px;
background: rgba(255, 255, 255, 0.15); /* Glassmorphism */
backdrop-filter: blur(50px);
border: 2px solid rgba(255, 255, 255, 0.3);
padding: clamp(24px, 4.06vh, 30px) clamp(24px, 3.33vw, 48px);
```

#### **Form Fields**

**1. Title**
```tsx
"Sign Up as an Influencer"
Font: Poppins, Bold (700)
Size: clamp(20px, 3.79vh, 28px)
Color: #20536D
```

**2. Subtitle**
```tsx
"Join thousands of influencers on InfluMojo"
Font: Poppins, Regular (400)
Size: clamp(12px, 2.03vh, 15px)
Color: #20536D
```

**3. Full Name Input**
```tsx
Label: "Full Name"
Placeholder: "Enter your full name..."
Height: clamp(45px, 6.90vh, 51px)
Border Radius: 10px
Background: rgba(255, 255, 255, 0.5)
Border: 1px solid rgba(32, 83, 109, 0.3)
```

**4. Mobile Number Input**
```tsx
Label: "Mobile Number"
Country Code: "+91" (dropdown icon)
Width: clamp(70px, 6.94vw, 100px)
Placeholder: "Enter your no..."
Instruction: "We will send you OTP on this mobile number to verify!"
```

**5. Terms & Conditions Checkbox**
```tsx
Checkbox: Custom styled (accent-color: #F37135)
Text: "By creating an account, you agree to Influmojo's Terms & Conditions and Privacy Policy."
Links: Orange (#F37135), underlined
```

**6. Sign Up Button**
```tsx
"Sign Up Free"
Width: 100%
Height: clamp(45px, 6.90vh, 51px)
Background: #F37135
Border Radius: 100px (pill)
Font: Poppins, SemiBold (600)
Color: #FFFFFF
```

**7. Google Sign Up**
```tsx
"Sign up with Gmail"
Width: 100%
Height: clamp(45px, 6.90vh, 51px)
Background: #FFFFFF
Border: 1px solid rgba(32, 83, 109, 0.2)
Icon: Gmail logo (20x20px)
Color: #20536D
```

**8. Login Link**
```tsx
"Already have an account? Login here"
Normal text: rgba(32, 83, 109, 0.7)
Link: #F37135, underlined
```

---

### **Component 2: OtpVerificationCard**
**Location:** `frontend/src/components/features/auth/OtpVerificationCard/`

#### **Card Styling**
```css
max-width: 450px;
min-height: 400px;
border-radius: 20px;
background: rgba(255, 255, 255, 0.15); /* Glassmorphism */
backdrop-filter: blur(50px);
border: 2px solid rgba(255, 255, 255, 0.3);
padding: clamp(24px, 4.06vh, 30px) clamp(20px, 2.78vw, 40px);
```

#### **Content Elements**

**1. Title**
```tsx
"Verify Your Email ID & Phone Number"
Font: Poppins, Bold (700)
Size: clamp(18px, 3.25vh, 24px)
Color: #FFFFFF
Line Height: 120%
```

**2. Instructions**
```tsx
"We've sent a verification code to:"
Font: Poppins, Regular (400)
Size: clamp(12px, 2.03vh, 15px)
Color: #FFFFFF
```

**3. User Info Display**
```tsx
User Name: Font-weight: 500, Size: clamp(13px, 2.17vh, 16px)
Phone Number: Same styling
Edit Button: 20x20px, rgba(255, 255, 255, 0.2) background
```

**4. OTP Input Boxes**
```tsx
Count: 4 boxes
Width: clamp(50px, 6.94vw, 100px) each
Height: clamp(50px, 8.12vh, 60px)
Border Radius: 10px
Background: rgba(255, 255, 255, 0.1)
Border: 1px solid rgba(255, 255, 255, 0.5)
Font Size: clamp(18px, 3.25vh, 24px)
Color: #FFFFFF
```

**Features:**
- Auto-focus next input on digit entry
- Backspace navigation
- Arrow key navigation
- Paste support (4-digit codes)

**5. Send Again Link**
```tsx
"Send Again"
Font: Poppins, Regular (400)
Size: clamp(11px, 1.76vh, 13px)
Color: #FFFFFF
Decoration: underline
State: Disabled during countdown
```

**6. Verify Button**
```tsx
"Verify OTP"
Width: 100%
Height: clamp(45px, 6.90vh, 51px)
Background: #F37135
Border Radius: 100px (pill)
Font: Poppins, SemiBold (600)
Color: #FFFFFF
State: Disabled until 4 digits entered
```

**7. Resend Timer**
```tsx
"Didn't receive the code? Resend in 33s"
Font: Poppins, Regular (400)
Size: clamp(11px, 1.76vh, 13px)
Color: #FFFFFF
Dynamic: Countdown from 33s to 0s
```

---

## 🔄 User Flow

### **Step 1: Initial Load**
```
User lands on /signup-influencer
→ Shows SignupForm on right column
→ Marketing content on left column
```

### **Step 2: Form Submission**
```
User fills form → Clicks "Sign Up Free"
→ Validates: fullName, mobileNumber (10 digits), acceptedTerms
→ Calls authAPI.sendOTP(phoneNumber)
→ Stores signupData in state
→ Transitions to OTP Verification
```

### **Step 3: OTP Verification**
```
User enters 4-digit OTP
→ Auto-enables "Verify OTP" button
→ Clicks "Verify OTP"
→ Calls authAPI.verifyOTP(phoneNumber, otp)
→ Success: Shows alert, redirects to dashboard
→ Error: Shows error message, allows retry
```

### **Step 4: Resend OTP**
```
Timer reaches 0s → "Send Again" enabled
→ User clicks "Send Again"
→ Calls authAPI.sendOTP(phoneNumber)
→ Resets timer to 33s
→ Clears OTP input
```

### **Step 5: Edit Info**
```
User clicks edit icon (pencil)
→ Returns to SignupForm
→ Pre-fills form data
→ Allows modification
```

---

## 📦 Components Created

### **1. OtpVerificationCard**
```
frontend/src/components/features/auth/OtpVerificationCard/
├── OtpVerificationCard.tsx       # Main component
├── OtpVerificationCard.types.ts  # TypeScript interfaces
└── index.ts                       # Barrel export
```

**Props:**
```typescript
interface OtpVerificationCardProps {
  userName: string;
  phoneNumber: string;
  email?: string;
  onVerifySuccess: (otp: string) => void;
  onResendOtp: () => void;
  onEditInfo?: () => void;
  isLoading?: boolean;
  className?: string;
}
```

### **2. SignupForm**
```
frontend/src/components/features/auth/SignupForm/
├── SignupForm.tsx       # Main component
├── SignupForm.types.ts  # TypeScript interfaces
└── index.ts             # Barrel export
```

**Props:**
```typescript
interface SignupFormProps {
  onSignupSuccess: (data: SignupData) => void;
  onGoogleSignup?: () => void;
  onLoginClick?: () => void;
  isLoading?: boolean;
  className?: string;
}

interface SignupData {
  fullName: string;
  mobileNumber: string;
  countryCode: string;
  acceptedTerms: boolean;
}
```

### **3. SignupInfluencerPage**
```
frontend/src/app/(public)/signup-influencer/
└── page.tsx  # Main page component
```

**State Management:**
```typescript
const [showOtpVerification, setShowOtpVerification] = useState(false);
const [signupData, setSignupData] = useState<SignupData | null>(null);
const [isLoading, setIsLoading] = useState(false);
```

---

## 🎨 Responsive Design

### **Desktop (1920px × 1080px)**
```css
Grid: 2 columns (50% / 50%)
Padding: 74px horizontal
Marketing content: Left-aligned
Form: Right-aligned (max-width: 450-500px)
```

### **Laptop (1366px × 768px)**
```css
Grid: 2 columns (optimized with clamp)
Padding: Responsive (clamp-based)
All dimensions scale proportionally
```

### **Mobile (< 1024px)**
```css
Grid: 1 column (stacked vertically)
Padding: 16px horizontal
Marketing content: Center-aligned
Form: Full-width with max-width constraint
```

---

## 🔌 API Integration

### **Authentication Service**
**Location:** `frontend/src/services/apiService.ts`

**Methods Used:**
```typescript
// Send OTP to phone number
authAPI.sendOTP(phoneNumber: string): Promise<{ otp?: string }>

// Verify OTP
authAPI.verifyOTP(phoneNumber: string, otp: string): Promise<AuthResponse>
```

**Error Handling:**
- Try-catch blocks around all API calls
- User-friendly error messages via alerts
- Console logging for debugging
- Loading states during API calls

---

## 🎭 Fonts Configuration

### **Updated Files**

**1. layout.tsx**
```typescript
import { Roboto, Roboto_Serif } from 'next/font/google';

const roboto = Roboto({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

const robotoSerif = Roboto_Serif({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-roboto-serif',
  display: 'swap',
});
```

**2. tailwind.config.js**
```javascript
fontFamily: {
  'roboto': ['var(--font-roboto)', /* fallbacks */],
  'roboto-serif': ['var(--font-roboto-serif)', /* fallbacks */],
}
```

**Usage in Components:**
```tsx
className="font-roboto"        // Roboto font
className="font-roboto-serif"  // Roboto Serif font
```

---

## 🖼️ Assets Used

### **Images**
```
/assets/media/images/signup background.png  # Page background
/assets/icons/Vector.png                     # Edit pencil icon
/assets/icons/gmail.png                      # Gmail logo (20x20px)
```

---

## ✅ Features Implemented

### **Form Validation**
- ✅ Required fields: Full Name, Mobile Number, Terms Acceptance
- ✅ Mobile number: 10 digits, numeric only
- ✅ Real-time validation feedback
- ✅ Disabled submit until valid

### **OTP Input**
- ✅ 4 separate input boxes
- ✅ Auto-focus next on digit entry
- ✅ Backspace navigation to previous
- ✅ Arrow key navigation (left/right)
- ✅ Paste support for 4-digit codes
- ✅ Numeric input only

### **UX Enhancements**
- ✅ Loading states during API calls
- ✅ Disabled states for buttons
- ✅ Countdown timer (33s) for OTP resend
- ✅ Edit functionality to return to signup form
- ✅ Glassmorphism effects (backdrop blur)
- ✅ Smooth transitions between states
- ✅ Hover states on all interactive elements

### **Responsive**
- ✅ Fully responsive using clamp() for all dimensions
- ✅ Mobile-first approach
- ✅ Desktop: 2-column layout
- ✅ Mobile: Stacked layout
- ✅ Optimized for Figma canvas (1438×738)
- ✅ Laptop screen (1366×768)
- ✅ Desktop screen (1920×1080)

---

## 🚀 Future Enhancements

### **Potential Additions**
1. **Email Verification:** Add separate email OTP flow
2. **Social Sign Up:** Complete Google OAuth integration
3. **Password Setup:** Optional password creation
4. **Profile Completion:** Redirect to profile setup after verification
5. **Error Boundaries:** Add error boundary components
6. **Analytics:** Track signup funnel metrics
7. **Animations:** Add subtle animations for state transitions
8. **Accessibility:** ARIA labels, keyboard navigation, screen reader support

---

## 📝 Testing Checklist

### **Functional Testing**
- [ ] Form submission with valid data
- [ ] Form validation (empty fields, invalid phone)
- [ ] OTP sending (API call successful)
- [ ] OTP verification (correct/incorrect codes)
- [ ] OTP resend functionality
- [ ] Edit info button (return to form)
- [ ] Google signup button
- [ ] Login link navigation
- [ ] Explore campaigns button

### **UI/UX Testing**
- [ ] Glassmorphism effects visible
- [ ] Fonts loaded correctly (Roboto, Roboto Serif)
- [ ] Responsive layout (desktop, laptop, mobile)
- [ ] Hover states on buttons
- [ ] Loading states during API calls
- [ ] Timer countdown accuracy
- [ ] OTP input auto-focus behavior
- [ ] Paste functionality for OTP

### **Cross-Browser Testing**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

---

## 📚 Related Documentation

- **Landing Page Setup:** `frontend/LANDING_PAGE_SETUP.md`
- **Responsive Design Strategy:** `frontend/RESPONSIVE_DESIGN_STRATEGY.md`
- **Component Catalog:** `frontend/COMPONENT_CATALOG.md`
- **Development Guide:** `frontend/DEVELOPMENT_GUIDE.md`

---

## 🎉 Summary

A fully functional, pixel-perfect signup flow page for influencers featuring:
- ✅ Two-column hero layout with marketing content
- ✅ Dynamic form (Signup → OTP Verification)
- ✅ Glassmorphism card designs
- ✅ Complete API integration
- ✅ Advanced OTP input handling
- ✅ Fully responsive design
- ✅ Custom Roboto/Roboto Serif fonts
- ✅ Matching Figma specifications exactly

**Ready for production testing!** 🚀

