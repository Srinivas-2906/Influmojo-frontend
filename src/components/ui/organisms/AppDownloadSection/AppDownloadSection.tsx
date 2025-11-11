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
      className={cn('w-full px-4 md:px-[40px] relative overflow-hidden', className)}
      style={{
        height: 'clamp(450px, 70.83vh, 544px)', // Match height of Step 1, 2, 3
        paddingTop: 'clamp(50px, 7.81vh, 60px)',
        paddingBottom: '0px',
        backgroundColor: '#F8F4E8',
      }}
    >
      {/* Background Image with Opacity - Hashtag text at top */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/media/images/appdownload%20bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'top center', // Hashtag appears at top
          backgroundRepeat: 'no-repeat',
          opacity: 0.02, // Same as How It Works sections - 2%
        }}
      />

      {/* Large Background Logo - mojo-2 */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 'clamp(260px, 23.61vw, 340px)', // Reduced: 340px (was 394px)
          height: 'clamp(260px, 46vh, 340px)', // Reduced proportionally
          left: 'clamp(480px, 58vw, 840px)', // Moved a little more to the right
          bottom: 0,
          opacity: 0.8,
        }}
      >
        <img
          src="/assets/logo/mojo-2.png"
          alt=""
          className="w-full h-full object-contain"
          style={{
            objectPosition: 'bottom center',
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto flex flex-col">
        {/* Banner */}
        <div className="flex justify-center">
          <div
            className="font-roboto font-semibold text-white text-center"
            style={{
              background: '#F37135',
              borderRadius: '999px',
              padding: 'clamp(8px, 1.3vh, 12px) clamp(18px, 2.6vw, 32px)',
              fontSize: 'clamp(12px, 2.08vh, 16px)',
              boxShadow: '0px 10px 24px rgba(243, 113, 53, 0.35)',
            }}
          >
            No DMs. No Delays. No Middlemen. Just verified collabs and guaranteed payments.
          </div>
        </div>

        <div className="relative flex-1 w-full mt-[clamp(24px,3.9vh,32px)] flex items-end md:items-center">
          {/* Left Section - Logo + Text Content + Download Buttons (Vertical Flow) */}
          <div 
            className="flex items-start" 
            style={{ 
              gap: 'clamp(12px, 1.39vw, 20px)',
            }}
          >
            {/* App Logo */}
            <div
              style={{
                width: 'clamp(80px, 7.64vw, 110px)',
                height: 'clamp(80px, 14.88vh, 110px)',
                flexShrink: 0,
              }}
            >
              <img
                src="/assets/logo/mojo-1.png"
                alt="Influmojo App"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Text Content + Download Buttons */}
            <div className="flex flex-col" style={{ gap: 'clamp(10px, 2.08vh, 16px)' }}>
              {/* Main Heading */}
              <h2
                className="font-inter font-semibold"
                style={{
                  fontSize: 'clamp(20px, 4.06vh, 30px)',
                  lineHeight: '1.1',
                  letterSpacing: '0%',
                  color: '#20536D',
                  maxWidth: 'clamp(380px, 38.89vw, 560px)',
                }}
              >
                India's First Tech-Enabled Influencer Marketing App
              </h2>

              {/* Subheading */}
              <h3
                className="font-alice"
                style={{
                  fontSize: 'clamp(16px, 2.84vh, 21px)',
                  fontWeight: 400,
                  lineHeight: '1.1',
                  letterSpacing: '0%',
                  color: '#20536D',
                  maxWidth: 'clamp(260px, 23.61vw, 340px)',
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
                        width: 'clamp(14px, 2.30vh, 17px)',
                        height: 'clamp(14px, 2.30vh, 17px)',
                      }}
                    />
                  ))}
                </div>

                {/* Trusted By Text */}
                <span
                  className="font-alice"
                  style={{
                    fontSize: 'clamp(13px, 2.17vh, 16px)',
                    fontWeight: 400,
                    lineHeight: '1.1',
                    letterSpacing: '0%',
                    color: '#20536D',
                  }}
                >
                  Trusted by 15,000+ Users
                </span>
              </div>

              {/* Download Buttons Container */}
              <div
                style={{
                  marginTop: 'clamp(20px, 3.39vh, 26px)',
                  marginLeft: 'clamp(152px, 20.83vw, 280px)',
                }}
              >
                {/* Download Text - Centered between buttons */}
                <h3
                  className="font-inter font-semibold"
                  style={{
                    fontSize: 'clamp(14px, 2.44vh, 18px)',
                    lineHeight: '1.1',
                    letterSpacing: '0%',
                    color: '#20536D',
                    marginBottom: 'clamp(10px, 1.82vh, 14px)', // Gap before buttons
                    width: 'calc(clamp(100px, 8.68vw, 125px) * 2 + clamp(12px, 1.67vw, 24px))', // Width = button + gap + button
                    textAlign: 'center',
                  }}
                >
                  Download influmojo App
                </h3>

                {/* App Store Buttons - Left Aligned with stars */}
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
            </div>
          </div>

          {/* Phone Mockups - Positioned Below Heading */}
          <div
            className="absolute flex-shrink-0 flex items-end justify-center"
            style={{
              width: 'clamp(280px, 25vw, 360px)',
              height: 'clamp(210px, 37vh, 274px)',
              right: 'clamp(0px, 0vw, 10px)',
              bottom: 0,
            }}
          >
            <img
              src="/assets/media/images/Phons.png"
              alt="Influmojo App"
              className="w-full h-full object-contain"
              style={{
                objectPosition: 'bottom center',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

