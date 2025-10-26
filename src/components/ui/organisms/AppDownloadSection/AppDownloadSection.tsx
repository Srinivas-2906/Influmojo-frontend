'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { AppDownloadSectionProps } from './AppDownloadSection.types';

export const AppDownloadSection = ({ 
  className,
  onGooglePlayClick,
  onAppStoreClick 
}: AppDownloadSectionProps) => {
  return (
    <section
      className={cn('w-full relative overflow-hidden', className)}
      style={{
        height: 'clamp(200px, 35vh, 260px)', // Optimized for laptop: 260px (was 288px)
        backgroundColor: '#F8F4E8',
      }}
    >
      {/* Background Image with Opacity - Same as footer */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/media/images/footer-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.04, // Very subtle - 4%
        }}
      />

      {/* Large Background Logo - mojo-2 */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 'clamp(260px, 23.61vw, 340px)', // Reduced: 340px (was 394px)
          height: 'clamp(260px, 46vh, 340px)', // Reduced proportionally
          left: 'clamp(520px, 62.5vw, 900px)', // Adjusted left position
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: 0.5,
        }}
      >
        <img
          src="/assets/logo/mojo-2.png"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto">
        <div className="relative h-full">
          {/* Left Section - Logo + Text Content (Separate Container with gaps) */}
          <div 
            className="flex items-start" 
            style={{ 
              gap: 'clamp(12px, 1.39vw, 20px)',
              paddingTop: 'clamp(20px, 4.19vh, 31px)', // Small gap from top (31px at Figma)
              paddingLeft: 'clamp(12px, 1.11vw, 16px)', // Small gap from left (16px at Figma)
            }}
          >
            {/* App Logo - Reduced Size */}
            <div
              style={{
                width: 'clamp(80px, 7.64vw, 110px)', // Reduced: 110px (was 129px)
                height: 'clamp(80px, 14.88vh, 110px)', // Reduced proportionally
                flexShrink: 0,
              }}
            >
              <img
                src="/assets/logo/mojo-1.png"
                alt="Influmojo App"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Text Content */}
            <div className="flex flex-col" style={{ gap: 'clamp(8px, 1.62vh, 12px)' }}>
              {/* Main Heading */}
              <h2
                className="font-inter font-semibold"
                style={{
                  fontSize: 'clamp(20px, 4.06vh, 30px)', // Reduced: 30px (was 34px)
                  lineHeight: '1.1', // Optimized for laptop screens
                  letterSpacing: '0%',
                  color: '#20536D',
                  maxWidth: 'clamp(380px, 38.89vw, 560px)', // Reduced width
                }}
              >
                India's First Tech-Enabled Influencer Marketing App
              </h2>

              {/* Subheading */}
              <h3
                className="font-alice"
                style={{
                  fontSize: 'clamp(16px, 2.84vh, 21px)', // Reduced: 21px (was 24px)
                  fontWeight: 400,
                  lineHeight: '1.1', // Optimized for laptop screens
                  letterSpacing: '0%',
                  color: '#20536D',
                  maxWidth: 'clamp(260px, 23.61vw, 340px)', // Reduced width
                }}
              >
                Revolutionizing Brand-Influencer Collaborations.
              </h3>

              {/* Rating & Trusted Users */}
              <div className="flex items-center" style={{ gap: 'clamp(12px, 1.39vw, 20px)' }}>
                {/* 5 Stars */}
                <div className="flex items-center" style={{ gap: 'clamp(2px, 0.28vw, 4px)' }}>
                  {[...Array(5)].map((_, i) => (
                    <img
                      key={i}
                      src="/assets/icons/star.png"
                      alt=""
                      style={{
                        width: 'clamp(14px, 2.30vh, 17px)', // Reduced: 17px (was 19px)
                        height: 'clamp(14px, 2.30vh, 17px)',
                      }}
                    />
                  ))}
                </div>

                {/* Trusted By Text */}
                <span
                  className="font-alice"
                  style={{
                    fontSize: 'clamp(13px, 2.17vh, 16px)', // Reduced: 16px (was 18px)
                    fontWeight: 400,
                    lineHeight: '1.1', // Optimized for laptop screens
                    letterSpacing: '0%',
                    color: '#20536D',
                  }}
                >
                  Trusted by 15,000+ Users
                </span>
              </div>
            </div>
          </div>

          {/* Download Section - Text + Buttons (Absolutely Positioned) */}
          <div 
            className="absolute flex flex-col items-center" 
            style={{ 
              gap: 'clamp(8px, 1.62vh, 12px)',
              left: 'clamp(380px, 41.67vw, 600px)',
              top: '75%', // Moved down more
              transform: 'translateY(-50%)',
            }}
          >
            {/* Download Text */}
            <h3
              className="font-inter font-semibold text-center"
              style={{
                fontSize: 'clamp(14px, 2.44vh, 18px)',
                lineHeight: '1.1',
                letterSpacing: '0%',
                color: '#20536D',
              }}
            >
              Download influmojo App
            </h3>

            {/* App Store Buttons */}
            <div className="flex items-center" style={{ gap: 'clamp(12px, 1.67vw, 24px)' }}>
              {/* Google Play */}
              <button
                onClick={onGooglePlayClick}
                className="hover:opacity-90 transition-opacity cursor-pointer"
                style={{
                  width: 'clamp(100px, 8.68vw, 125px)',
                  height: 'clamp(30px, 4.87vh, 36px)',
                }}
              >
                <img
                  src="/assets/icons/gplay.png"
                  alt="Get it on Google Play"
                  className="w-full h-full object-contain"
                />
              </button>

              {/* App Store */}
              <button
                onClick={onAppStoreClick}
                className="hover:opacity-90 transition-opacity cursor-pointer"
                style={{
                  width: 'clamp(100px, 8.68vw, 125px)',
                  height: 'clamp(30px, 4.87vh, 36px)',
                }}
              >
                <img
                  src="/assets/icons/appstore.png"
                  alt="Download on the App Store"
                  className="w-full h-full object-contain"
                />
              </button>
            </div>
          </div>

          {/* Phone Mockups (Absolutely Positioned - Separate) */}
          <div
            className="absolute flex-shrink-0"
            style={{
              width: 'clamp(280px, 25vw, 360px)',
              height: 'clamp(210px, 37vh, 274px)',
              right: 'clamp(60px, 6.94vw, 100px)', // Moved to right
              top: '52%', // Moved down
              transform: 'translateY(-50%)',
            }}
          >
            <img
              src="/assets/media/images/Phons.png"
              alt="Influmojo App"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

