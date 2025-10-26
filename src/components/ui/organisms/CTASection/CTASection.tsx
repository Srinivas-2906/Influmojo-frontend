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
          className="font-poppins font-semibold text-tertiary text-center mb-8"
          style={{
            width: 'clamp(400px, 66.67vw, 960px)',  // Wider than buttons (640px)
            fontSize: 'clamp(20px, 4.06vh, 30px)',
            lineHeight: '120%',
            letterSpacing: '0%',
            maxWidth: '90%',
            marginBottom: 'clamp(16px, 3.5vh, 32px)',  // More space between heading and buttons
          }}
        >
          {heading}
        </h2>

        {/* CTA Buttons Group */}
        <div
          className="flex items-center justify-center"
          style={{
            gap: 'clamp(16px, 1.67vw, 24px)',        // Gap between buttons
            width: 'clamp(300px, 40vw, 576px)',     // Reduced from 640px to 576px
          }}
        >
        {/* Join as Influencer Button */}
        <button
          onClick={handleInfluencerClick}
          className="rounded-[100px] font-poppins font-bold flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-200"
          style={{
            width: 'clamp(140px, 19vw, 274px)',     // Reduced from 308px to 274px
            height: 'clamp(40px, 5.95vh, 44px)',    // Reduced from 54px to 44px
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
            width: 'clamp(140px, 19vw, 274px)',     // Reduced from 308px to 274px
            height: 'clamp(40px, 5.95vh, 44px)',    // Reduced from 54px to 44px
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

