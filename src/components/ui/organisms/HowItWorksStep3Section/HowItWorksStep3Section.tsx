'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { HowItWorksStep3SectionProps } from './HowItWorksStep3Section.types';

export const HowItWorksStep3Section = ({ className }: HowItWorksStep3SectionProps) => {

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
        <div className="relative w-full h-full mx-auto px-4 md:px-[60px] 2xl:px-[80px]" style={{ maxWidth: 'min(1440px, 95vw)' }}>
          {/* How it Works Chip */}
          <button
            className="absolute font-roboto font-semibold text-white transition-all hover:opacity-90"
            style={{
              top: 'clamp(36px, 5.73vh, 44px)', // 44/768 = 5.73vh
              left: 'clamp(16px, 4vw, 60px)', // Responsive padding alignment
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
              left: 'clamp(40px, 21vw, 320px)',
              fontSize: 'clamp(60px, 9vh, 90px)',
              fontWeight: 700,
              lineHeight: '110%',
              letterSpacing: '-0.5px',
              color: '#20536D',
              zIndex: 2,
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Get Paid
          </h2>

          {/* Large Number "3" - Faded Background */}
          <div
            className="absolute font-roboto"
            style={{
              top: 'clamp(98px, 15.5vh, 126px)',
              left: '40px',
              fontSize: 'clamp(300px, 58vh, 420px)',
              fontWeight: 700,
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#20536D',
              opacity: 0.37,
              zIndex: 1,
            }}
          >
            3
          </div>

          {/* Step Title - "Deliver & Earn" */}
          <h3
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(210px, 33.8vh, 266px)',
              left: 'clamp(40px, 21vw, 320px)',
              fontSize: 'clamp(30px, 5.2vh, 38px)',
              fontWeight: 500,
              lineHeight: '110%',
              letterSpacing: '0%',
              color: '#F37135',
              maxWidth: 'clamp(320px, 30vw, 420px)',
              marginBottom: 'clamp(8px, 1.3vh, 12px)',
            }}
          >
            Deliver & Earn
          </h3>

          {/* Step Description */}
          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(250px, 38.8vh, 298px)',
              left: 'clamp(40px, 21vw, 320px)',
              fontSize: 'clamp(21px, 3.9vh, 28px)',
              fontWeight: 400,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Complete the collab, and get
            <br />
            paid instantly.
          </p>

          {/* Shared Step Illustration (match Step 1 positioning & asset) */}
          <div
            className="absolute"
            style={{
              top: '-9.5%',
              right: '0%',
              width: '27.16%',
              height: '127%',
              maxWidth: '371px',
              maxHeight: '693px',
              zIndex: 5,
            }}
          >
            <img
              src="/assets/media/images/bypmobile1.png"
              alt="Create & Earn Illustration"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Emoji3 - Only 1/4th on iPhone */}

          {/* "Payment Related No..." Box - Only 1/4th on iPhone */}
          <div
            className="absolute bg-white flex items-center justify-center"
            style={{
              top: '69%', // Same as Step 1 & 2
              right: '21%', // Same as Step 1 & 2
              width: '14.21%', // Same as Step 1 & 2
              height: '24.6%', // Same as Step 1 & 2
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
              Payment Related No...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

