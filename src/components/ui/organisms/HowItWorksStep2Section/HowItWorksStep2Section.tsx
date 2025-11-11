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
          background: '#F8F4E880', // Cream background with opacity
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
              top: 'clamp(140px, 22vh, 176px)',
              left: 'clamp(16px, 17vw, 234px)',
              fontSize: 'clamp(48px, 7vh, 72px)',
              fontWeight: 700,
              lineHeight: '110%',
              letterSpacing: '-0.5px',
              color: '#20536D',
              zIndex: 2,
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Collaborate
          </h2>

          {/* Large Number "2" - Faded Background */}
          <div
            className="absolute font-roboto"
            style={{
              top: 'clamp(98px, 15.5vh, 126px)',
              left: '40px', // Aligned with container padding (40px)
              fontSize: 'clamp(240px, 48vh, 360px)',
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
              top: 'clamp(210px, 33.8vh, 266px)',
              left: 'clamp(16px, 17vw, 234px)',
              fontSize: 'clamp(24px, 3.9vh, 30px)',
              fontWeight: 500,
              lineHeight: '110%',
              letterSpacing: '0%',
              color: '#F37135',
              maxWidth: 'clamp(320px, 30vw, 420px)',
              marginBottom: 'clamp(8px, 1.3vh, 12px)',
            }}
          >
            Get Booked
          </h3>

          {/* Step Description */}
          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(250px, 38.8vh, 298px)',
              left: 'clamp(16px, 17vw, 234px)',
              fontSize: 'clamp(18px, 3.13vh, 24px)',
              fontWeight: 400,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Brands discover and order your
            <br />
            services directly.
          </p>

          {/* iPhone 15 (2) - aligned with Step 3 */}
          <div
            className="absolute"
            style={{
              top: '13%',
              right: '8%',
              width: '17%',
              height: '87%',
              maxWidth: '232px',
              maxHeight: '473px',
              zIndex: 6,
            }}
          >
            <img
              src="/assets/media/images/Iphone 15 2.png"
              alt="Collaborate Phone"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Girl Dancing (bypmobile2 - flipped) - match Step 3 */}
          <div
            className="absolute"
            style={{
              top: '-1.5%',
              right: '-8%',
              width: '34%',
              height: '122%',
              maxWidth: '464px',
              maxHeight: '665px',
              zIndex: 5,
            }}
          >
            <img
              src="/assets/media/images/byp mobile2.png"
              alt="Collaborate Illustration"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Emoji2 - Only 1/4th on iPhone */}

          {/* "Collabs etc..." Box - Only 1/4th on iPhone */}
          <div
            className="absolute bg-white flex items-center justify-center"
            style={{
              top: '69%',
              right: '21%',
              width: '14.21%',
              height: '24.6%',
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

