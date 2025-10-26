'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CTASectionProps } from './CTASection.types';

export const CTASection = ({
  heading = "Where Brands and Influencers Grow Together",
  onInfluencerClick,
  onBrandClick,
  className,
}: CTASectionProps) => {
  const handleInfluencerClick = () => {
    console.log('🎨 Join as Influencer clicked');
    onInfluencerClick?.();
  };

  const handleBrandClick = () => {
    console.log('🏢 Join as Brand clicked');
    onBrandClick?.();
  };

  return (
    <section
      className={cn('w-full flex flex-col items-center justify-center', className)}
      style={{
        paddingTop: 'clamp(40px, 8.66vh, 64px)',      // Top spacing
        paddingBottom: 'clamp(40px, 8.66vh, 64px)',   // Bottom spacing
        background: '#F8F4E8',  // Cream/beige background
      }}
    >
      <div className="max-w-[1440px] mx-auto w-full px-4 flex flex-col items-center">
        {/* Heading - "Where Brands and Influencers Grow Together" */}
        <h2
          className="font-poppins font-medium text-tertiary text-center mb-8"
          style={{
            width: 'clamp(300px, 60.14vw, 866px)',   // 866/1440 = 60.14vw
            fontSize: 'clamp(24px, 4.87vh, 36px)',    // 36/739 = 4.87vh
            lineHeight: '100%',
            letterSpacing: '2%',
            maxWidth: '90%',
          }}
        >
          {heading}
        </h2>

        {/* CTA Buttons Group */}
        <div
          className="flex items-center justify-center"
          style={{
            gap: 'clamp(16px, 1.67vw, 24px)',        // Gap between buttons
            width: 'clamp(300px, 44.44vw, 640px)',   // 640/1440 = 44.44vw
          }}
        >
        {/* Join as Influencer Button */}
        <button
          onClick={handleInfluencerClick}
          className="rounded-[100px] font-poppins font-bold flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-200"
          style={{
            width: 'clamp(150px, 21.39vw, 308px)',   // 308/1440 = 21.39vw
            height: 'clamp(48px, 7.31vh, 54px)',     // 54/739 = 7.31vh
            background: '#F8F4E8',
            border: '1.5px solid #F37135',
            fontSize: 'clamp(14px, 2.44vh, 18px)',   // 18/739 = 2.44vh
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#20536D',
          }}
        >
          Join as Influencer
        </button>

        {/* Join as Brand Button */}
        <button
          onClick={handleBrandClick}
          className="rounded-[100px] font-poppins font-bold flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-200"
          style={{
            width: 'clamp(150px, 21.39vw, 308px)',   // 308/1440 = 21.39vw
            height: 'clamp(48px, 7.31vh, 54px)',     // 54/739 = 7.31vh
            background: '#F8F4E8',
            border: '1.5px solid #F37135',
            fontSize: 'clamp(14px, 2.44vh, 18px)',   // 18/739 = 2.44vh
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#20536D',
          }}
        >
          Join as Brand
        </button>
        </div>
      </div>
    </section>
  );
};

