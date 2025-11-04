'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { HowItWorksSectionProps } from './HowItWorksSection.types';

export const HowItWorksSection = ({ className }: HowItWorksSectionProps) => {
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
          marginTop: 'clamp(70px, 10.94vh, 84px)', // 84/768 = 10.94vh - spacing from top
          marginBottom: 'clamp(40px, 6.51vh, 50px)', // Added bottom padding
          background: '#F8F4E880', // Cream background - same as Step 2 & 3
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

          {/* Large Number "1" - Faded Background */}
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
            1
          </div>

          {/* Step Title - "Build Your Profile" */}
          <h3
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(190px, 30.21vh, 232px)', // Moved up from 257px
              left: 'clamp(16px, 17.13vw, 234px)', // Closer to number (was 275px)
              right: 'clamp(305px, 35vw, 478px)', // Responsive right constraint - keeps away from images
              fontSize: 'clamp(24px, 3.91vh, 30px)', // 30/768 = 3.91vh
              fontWeight: 700, // SemiBold 600 → 700
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#F37135',
            }}
          >
            Build Your Profile
          </h3>

          {/* Step Description */}
          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(230px, 36.59vh, 281px)', // Moved up from 308px
              left: 'clamp(16px, 17.13vw, 234px)', // Closer to number (was 275px)
              right: 'clamp(305px, 35vw, 478px)', // Responsive right constraint - keeps away from images
              fontSize: 'clamp(18px, 3.13vh, 24px)', // 24/768 = 3.13vh
              fontWeight: 400,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
            }}
          >
            Show your content, connect your platforms,
            <br />
            and let brands see your reach, all in one place.
          </p>

          {/* Right Side - Girl with Mobile - Percentage-based */}
          <div
            className="absolute"
            style={{
              top: '-9.5%', // Percentage-based - extends above container
              right: '0%', // Aligned to right edge - moved from 3%
              width: '27.16%', // 371/1366 = 27.16%
              height: '127%', // 693/544 = 127% of container height
              maxWidth: '371px',
              maxHeight: '693px',
              zIndex: 5,
            }}
          >
            <img
              src="/assets/media/images/bypmobile1.png"
              alt="Build Your Profile"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Emoji - Only 1/4th on Mobile Phone */}
          <div
            className="absolute"
            style={{
              top: '7.5%', // Percentage-based positioning
              right: '19%', // Moved further right - more visible on mobile
              width: '8.64%', // 118/1366 = 8.64%
              height: '21.7%', // 118/544 = 21.7%
              maxWidth: '118px',
              maxHeight: '118px',
              zIndex: 6,
            }}
          >
            <img
              src="/assets/media/images/emoji1.png"
              alt="Thumbs up"
              className="w-full h-full object-contain"
            />
          </div>

          {/* "Profile Likes etc..." Box - Only 1/4th on Mobile Phone */}
          <div
            className="absolute bg-white flex items-center justify-center"
            style={{
              top: '69%', // Percentage-based positioning
              right: '21%', // Moved right - a bit more visible on mobile
              width: '14.21%', // 194/1366 = 14.21%
              height: '24.6%', // 134/544 = 24.6%
              maxWidth: '194px',
              maxHeight: '134px',
              border: '1px solid #20536D',
              zIndex: 6,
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
              Profile Likes etc...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

