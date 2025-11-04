'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { BenefitsSectionProps } from './BenefitsSection.types';

export const BenefitsSection = ({ className }: BenefitsSectionProps) => {
  return (
    <section
      className={cn('relative w-full px-4 md:px-[40px] bg-white', className)}
      style={{
        paddingTop: 'clamp(60px, 9.77vh, 75px)', // Further increased top padding
        paddingBottom: 'clamp(12px, 2.08vh, 16px)', // 16px bottom padding
        backgroundColor: '#FFFFFF', // White background
      }}
    >
      <div
        className="max-w-[1440px] mx-auto"
        style={{
          maxWidth: 'clamp(1100px, 94.58vw, 1292px)', // 1292/1366 = 94.58vw
        }}
      >
        {/* Why Join Influmojo Chip */}
        <button
          className="font-roboto font-semibold text-white transition-all hover:opacity-90"
          style={{
            height: 'clamp(34px, 5.08vh, 39px)', // 39/768 = 5.08vh
            background: '#F37135',
            borderRadius: '100px',
            padding: '10px 24px',
            fontSize: 'clamp(13px, 2.08vh, 16px)',
            lineHeight: '100%',
            marginBottom: 'clamp(16px, 2.60vh, 20px)', // Gap to heading
          }}
        >
          Why Join Influmojo?
        </button>

        {/* Heading */}
        <div style={{ marginBottom: 'clamp(20px, 3.26vh, 25px)' }}>
          <h2
            className="font-roboto-serif text-tertiary"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(24px, 3.91vh, 30px)', // 30/768 = 3.91vh
              lineHeight: '150%',
              letterSpacing: '0%',
            }}
          >
            Impactful likes. Pure you
          </h2>
          <p
            className="font-roboto text-tertiary"
            style={{
              fontWeight: 500,
              fontSize: 'clamp(18px, 3.13vh, 24px)', // 24/768 = 3.13vh
              lineHeight: '150%',
              letterSpacing: '0%',
            }}
          >
            Collabs that value you and your time, no compromises.
          </p>
        </div>

        {/* Grid Container with Central iPhone */}
        <div className="relative" style={{ height: 'clamp(520px, 82.03vh, 630px)' }}>
          {/* 2x2 Grid */}
          <div
            className="grid grid-cols-2 grid-rows-2"
            style={{
              width: '100%',
              height: '100%',
              gap: '0', // No gap - boxes touch
            }}
          >
            {/* Top-Left: Quick Start, Big Impact */}
            <div
              className="relative flex flex-col items-center justify-center"
              style={{
                background: '#F8F4E880', // Cream background with opacity
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: 'clamp(10px, 1.95vh, 15px)' }}>
                <img
                  src="/assets/media/images/quick start.png"
                  alt="Quick Start"
                  style={{
                    width: 'clamp(60px, 5.42vw, 74px)', // 74/1366 = 5.42vw
                    height: 'clamp(60px, 9.64vh, 74px)', // 74/768 = 9.64vh
                  }}
                />
                <h3
                  className="font-roboto text-center"
                  style={{
                    fontWeight: 700, // SemiBold 600 → 700
                    fontSize: 'clamp(16px, 2.60vh, 20px)', // 20/768 = 2.60vh
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#F37135',
                  }}
                >
                  Quick Start, Big Impact
                </h3>
                <p
                  className="font-roboto text-center"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(13px, 2.08vh, 16px)', // 16/768 = 2.08vh
                    lineHeight: '120%',
                    letterSpacing: '0%',
                    color: '#20536D',
                    maxWidth: '150px',
                  }}
                >
                  Set up fast. Start earning sooner.
                </p>
              </div>
            </div>

            {/* Top-Right: Real Brands & Collabs */}
            <div
              className="relative flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #F37135 72.26%, #E23F14 100%)',
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: 'clamp(10px, 1.95vh, 15px)' }}>
                <img
                  src="/assets/media/images/relab brand and collabs.png"
                  alt="Real Brands"
                  style={{
                    width: 'clamp(60px, 5.42vw, 74px)',
                    height: 'clamp(60px, 9.64vh, 74px)',
                  }}
                />
                <h3
                  className="font-roboto text-center text-white"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(16px, 2.60vh, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Real Brands & Collabs
                </h3>
                <p
                  className="font-roboto text-center text-white"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(13px, 2.08vh, 16px)',
                    lineHeight: '120%',
                    letterSpacing: '0%',
                    maxWidth: '181px',
                  }}
                >
                  Work with trusted brands that fit your vibe.
                </p>
              </div>
            </div>

            {/* Bottom-Left: Collabs Anytime, Anywhere */}
            <div
              className="relative flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #F37135 72.07%, #E23F14 100%)',
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: 'clamp(10px, 1.95vh, 15px)' }}>
                <img
                  src="/assets/media/images/collab anytime.png"
                  alt="Collabs Anytime"
                  style={{
                    width: 'clamp(60px, 5.42vw, 74px)',
                    height: 'clamp(60px, 9.64vh, 74px)',
                  }}
                />
                <h3
                  className="font-roboto text-center text-white"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(16px, 2.60vh, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Collabs Anytime, Anywhere
                </h3>
                <p
                  className="font-roboto text-center text-white"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(13px, 2.08vh, 16px)',
                    lineHeight: '120%',
                    letterSpacing: '0%',
                    maxWidth: '182px',
                  }}
                >
                  Join campaigns online or in person, it's your call.
                </p>
              </div>
            </div>

            {/* Bottom-Right: Grow Your Mojo */}
            <div
              className="relative flex flex-col items-center justify-center"
              style={{
                background: '#F8F4E880', // Cream background with opacity
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: 'clamp(10px, 1.95vh, 15px)' }}>
                <img
                  src="/assets/media/images/Grow your mojo.png"
                  alt="Grow Your Mojo"
                  style={{
                    width: 'clamp(60px, 5.42vw, 74px)',
                    height: 'clamp(60px, 9.64vh, 74px)',
                  }}
                />
                <h3
                  className="font-roboto text-center"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(16px, 2.60vh, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#F37135',
                  }}
                >
                  Grow Your Mojo
                </h3>
                <p
                  className="font-roboto text-center"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(13px, 2.08vh, 16px)',
                    lineHeight: '120%',
                    letterSpacing: '0%',
                    color: '#20536D',
                    maxWidth: '195px',
                  }}
                >
                  Track wins, earn more, and level up your creator game.
                </p>
              </div>
            </div>
          </div>

          {/* Central iPhone Mockup - Absolutely Positioned */}
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              zIndex: 10,
            }}
          >
            <img
              src="/assets/media/images/Iphone 15.png"
              alt="Influmojo App"
              className="object-contain"
              style={{
                width: 'clamp(180px, 16.17vw, 220.82px)', // 220.82/1366 = 16.17vw
                height: 'clamp(370px, 58.63vh, 450.31px)', // 450.31/768 = 58.63vh
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

