'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { InfluencerMovementSectionProps } from './InfluencerMovementSection.types';

export const InfluencerMovementSection = ({
  onJoinClick,
  className,
}: InfluencerMovementSectionProps) => {
  return (
    <section
      className={cn('w-full px-4 md:px-[60px] 2xl:px-[80px] relative overflow-visible', className)}
      style={{
        minHeight: 'clamp(300px, 49.48vh, 380px)', // 380/768 = 49.48vh
        paddingTop: 'clamp(36px, 5.73vh, 44px)', // 44/768 = 5.73vh
        paddingBottom: 'clamp(36px, 5.73vh, 44px)',
        backgroundColor: '#F8F4E880', // Cream background with opacity
      }}
    >
      <div className="relative w-full h-full mx-auto" style={{ maxWidth: 'min(1440px, 95vw)' }}>
        <div className="relative h-full flex items-center justify-between">
          {/* Left Content */}
          <div
            className="flex flex-col z-10"
            style={{
              maxWidth: 'clamp(550px, 47.92vw, 690px)', // 690/1440 = 47.92vw
            }}
          >
            {/* Main Heading */}
            <h2
              className="font-roboto-serif"
              style={{
                fontSize: 'clamp(22px, 3.91vh, 30px)', // 30/768 = 3.91vh
                fontWeight: 700,
                lineHeight: '150%',
                letterSpacing: '0%',
                color: '#20536D',
                marginBottom: 'clamp(12px, 3.13vh, 24px)', // Further reduced gap to subheading
              }}
            >
              Your Next Big Brand Collab Is Waiting.
            </h2>

            {/* Subheading */}
            <p
              className="font-roboto"
              style={{
                fontSize: 'clamp(16px, 2.60vh, 20px)', // 20/768 = 2.60vh
                fontWeight: 400,
                lineHeight: '150%',
                letterSpacing: '0%',
                color: '#20536D',
                maxWidth: 'clamp(500px, 43.47vw, 626px)', // 626/1440 = 43.47vw
                marginBottom: 'clamp(28px, 5.47vh, 42px)', // Gap to button
              }}
            >
              Get verified, apply for campaigns, and grow your influence
              <br />
              with trusted brands.
            </p>

            {/* CTA Button */}
            <button
              onClick={onJoinClick}
              className="font-roboto font-semibold text-white transition-all hover:opacity-90 hover:scale-105 duration-200"
              style={{
                width: 'clamp(220px, 18.75vw, 270px)', // 270/1440 = 18.75vw
                height: 'clamp(36px, 5.21vh, 40px)', // 40/768 = 5.21vh
                borderRadius: '74px',
                background: '#F37135',
                fontSize: 'clamp(12px, 1.82vh, 14px)', // 14/768 = 1.82vh
                fontWeight: 600,
                lineHeight: '100%',
                letterSpacing: '0%',
              }}
            >
              Explore Live Campaigns
            </button>
          </div>
        </div>
      </div>

      {/* Right - iPhone Image - Positioned at the right edge of the page, relative to section */}
      <div
        className="absolute flex-shrink-0"
        style={{
          width: 'clamp(280px, 25vw, 417px)',
          height: 'clamp(260px, 44vh, 382px)',
          right: 'clamp(-16px, -4.17vw, -80px)', // Negative right matches section padding to reach page edge
          top: '50%',
          transform: 'translateY(-50%)',
          border: '2px solid #FFFFFF',
          zIndex: 5,
        }}
      >
        <img
          src="/assets/media/images/iphone mojo.png"
          alt="Influmojo App on iPhone"
          className="w-full h-full object-cover"
          style={{
            objectPosition: 'center',
          }}
        />
      </div>
    </section>
  );
};

