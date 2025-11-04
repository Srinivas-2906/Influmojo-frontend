'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { HowItWorksStep2SectionProps } from './HowItWorksStep2Section.types';

export const HowItWorksStep2Section = ({ className }: HowItWorksStep2SectionProps) => {
  return (
    <section
      className={cn('relative w-full bg-white', className)}
      style={{
        height: 'auto', // Auto height - ends where content ends
      }}
    >
      {/* Inner Container */}
      <div
        className="w-full relative overflow-hidden"
        style={{
          height: 'clamp(450px, 70.83vh, 544px)', // 544/768 = 70.83vh
          marginTop: 'clamp(44px, 7.03vh, 54px)', // 54/768 = 7.03vh - spacing from previous section
          marginBottom: 'clamp(40px, 6.51vh, 50px)', // Added bottom padding
          background: '#F8F4E880', // Cream background with opacity
          // Sticky removed
        }}
      >
        {/* Background Image Container */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.02,
            zIndex: 0,
            display: 'flex',
            alignItems: 'flex-end', // Align image to bottom
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/media/images/background 123.png"
            alt="Background pattern"
            style={{
              width: '120%',
              height: 'auto',
              minHeight: '100%', // Ensure it covers full height
              objectFit: 'contain',
              objectPosition: 'center bottom', // Keep INFLUENCER at bottom
            }}
          />
        </div>
        {/* Content Container */}
        <div className="relative w-full h-full max-w-[1440px] mx-auto px-4 md:px-[40px]">
          {/* How it Works Chip */}
          <button
            className="absolute font-roboto font-semibold text-white transition-all hover:opacity-90"
            style={{
              top: 'clamp(36px, 5.73vh, 44px)', // 44/768 = 5.73vh
              left: '40px', // Aligned with container padding (40px)
              height: 'clamp(34px, 5.08vh, 39px)', // 39/768 = 5.08vh
              background: '#F37135',
              borderRadius: '100px',
              padding: '10px 24px',
              fontSize: 'clamp(13px, 2.08vh, 16px)', // 16/768 = 2.08vh
              fontWeight: 700, // SemiBold 600 → 700
              lineHeight: '120%',
              textAlign: 'center',
            }}
          >
            How it Works?
          </button>

          {/* Main Heading */}
          <h2
            className="absolute font-roboto-serif"
            style={{
              top: 'clamp(88px, 13.93vh, 107px)', // 107/768 = 13.93vh
              left: '40px', // Aligned with container padding (40px)
              fontSize: 'clamp(24px, 3.91vh, 30px)', // 30/768 = 3.91vh
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
              maxWidth: 'clamp(590px, 52.49vw, 717px)', // 717/1366 = 52.49vw
            }}
          >
            From Scroll to Collab Your Success Starts Here.
          </h2>

          {/* Large Number "2" - Faded Background */}
          <div
            className="absolute font-roboto"
            style={{
              top: 'clamp(143px, 22.53vh, 173px)', // 173/768 = 22.53vh
              left: '40px', // Aligned with container padding (40px)
              fontSize: 'clamp(260px, 52.08vh, 400px)', // 400/768 = 52.08vh
              fontWeight: 700,
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#20536D',
              opacity: 0.37,
              zIndex: 1,
            }}
          >
            2
          </div>

          {/* Step Title - "Find the Right Collabs" */}
          <h3
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(190px, 30.21vh, 232px)', // Same as step 1
              left: 'clamp(16px, 17.13vw, 234px)', // Closer to number (same as Step 1)
              right: 'clamp(305px, 35vw, 478px)', // Responsive right constraint
              fontSize: 'clamp(24px, 3.91vh, 30px)', // 30/768 = 3.91vh
              fontWeight: 700,
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#F37135',
            }}
          >
            Find the Right Collabs
          </h3>

          {/* Step Description */}
          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(230px, 36.59vh, 281px)', // Same as step 1
              left: 'clamp(16px, 17.13vw, 234px)', // Closer to number (same as Step 1)
              right: 'clamp(305px, 35vw, 478px)', // Responsive right constraint
              fontSize: 'clamp(18px, 3.13vh, 24px)', // 24/768 = 3.13vh
              fontWeight: 400,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
            }}
          >
            Match with brands that fit your style and
            <br />
            audience instantly.
          </p>

          {/* iPhone 15 (2) - Aligned with Step 1 phone left edge */}
          <div
            className="absolute"
            style={{
              top: '13%', // 70.83/544 = 13%
              right: '8%', // Aligned so left edge matches Step 1 phone left edge
              width: '17%', // 232.11/1366 = 17%
              height: '87%', // 473.33/544 = 87%
              maxWidth: '232px',
              maxHeight: '473px',
              zIndex: 6,
            }}
          >
            <img
              src="/assets/media/images/Iphone 15 2.png"
              alt="iPhone with Collabs"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Girl Dancing (bypmobile2 - flipped) - Scaled to iPhone size */}
          <div
            className="absolute"
            style={{
              top: '-9.5%', // Same as Step 1 girl - extends above
              right: '-14%', // Extends slightly beyond edge
              width: '36%', // Increased for larger scale
              height: '127%', // Same as Step 1 girl - full height
              maxWidth: '492px', // Increased for larger scale
              maxHeight: '693px', // Same as Step 1 girl
              zIndex: 5,
              transform: 'scaleX(-1)', // Flip horizontally (angle: -180deg)
            }}
          >
            <img
              src="/assets/media/images/byp mobile2.png"
              alt="Find the Right Collabs"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Emoji2 - Only 1/4th on iPhone */}
          <div
            className="absolute"
            style={{
              top: '7.5%', // Percentage-based
              right: '19%', // Moved further right - more visible on mobile (same as Step 1)
              width: '8.64%', // Percentage-based
              height: '21.7%', // Percentage-based
              maxWidth: '118px',
              maxHeight: '118px',
              zIndex: 7,
            }}
          >
            <img
              src="/assets/media/images/emoji2.png"
              alt="Star eyes emoji"
              className="w-full h-full object-contain"
            />
          </div>

          {/* "Collabs etc..." Box - Only 1/4th on iPhone */}
          <div
            className="absolute bg-white flex items-center justify-center"
            style={{
              top: '69%', // Percentage-based
              right: '21%', // Moved right - a bit more visible on mobile (same as Step 1)
              width: '14.21%', // Percentage-based
              height: '24.6%', // Percentage-based
              maxWidth: '194px',
              maxHeight: '134px',
              border: '1px solid #20536D',
              zIndex: 7,
            }}
          >
            <span
              className="font-roboto"
              style={{
                fontSize: 'clamp(14px, 2.34vh, 18px)',
                fontWeight: 500,
                color: '#20536D',
                textAlign: 'center',
              }}
            >
              Collabs etc...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

