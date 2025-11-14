'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { HowItWorksSectionProps } from './HowItWorksSection.types';

export const HowItWorksSection = ({ className, isSticky = true }: HowItWorksSectionProps) => {
  return (
    <section
      className={cn('relative w-full bg-white', className)}
      style={{
        height: 'auto',
      }}
    >
      <div
        className="w-full relative overflow-hidden"
        style={{
          height: 'clamp(450px, 70.83vh, 544px)',
          marginTop: isSticky ? '0px' : 'clamp(70px, 10.94vh, 84px)',
          marginBottom: isSticky ? '0px' : 'clamp(40px, 6.51vh, 50px)',
          background: '#F8F4E880',
          position: isSticky ? 'sticky' : 'relative',
          top: isSticky ? '0' : 'auto',
          zIndex: isSticky ? 10 : 'auto',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.02,
            zIndex: 0,
            display: 'flex',
            alignItems: 'flex-end',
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
              minHeight: '100%',
              objectFit: 'contain',
              objectPosition: 'center bottom',
            }}
          />
        </div>
        
        <div className="relative w-full h-full mx-auto px-4 md:px-[60px] 2xl:px-[80px]" style={{ maxWidth: 'min(1440px, 95vw)' }}>
          <button
            className="absolute font-roboto-serif font-semibold text-white transition-all hover:opacity-90"
            style={{
              top: 'clamp(36px, 5.73vh, 44px)',
              left: 'clamp(16px, 4vw, 60px)',
              height: 'clamp(34px, 5.08vh, 39px)',
              background: '#F37135',
              borderRadius: '100px',
              padding: '10px 24px',
              fontSize: 'clamp(13px, 2.08vh, 16px)',
              fontWeight: 700,
              lineHeight: '120%',
              textAlign: 'center',
            }}
          >
            How it Works?
          </button>

          <h2
            className="absolute font-roboto-serif"
            style={{
              top: 'clamp(140px, 22vh, 176px)',
              left: 'clamp(40px, 21vw, 320px)',
              fontSize: 'clamp(64px, 9.5vh, 92px)',
              fontWeight: 700,
              lineHeight: '100%',
              letterSpacing: '0px',
              color: '#20536D',
              zIndex: 2,
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Create
          </h2>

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
            1
          </div>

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
            }}
          >
            List Your Profile
          </h3>

          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(246px, 38vh, 292px)',
              left: 'clamp(40px, 21vw, 320px)',
              fontSize: 'clamp(21px, 3.9vh, 28px)',
              fontWeight: 400,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
              marginTop: 'clamp(14px, 2.3vh, 18px)',
              maxWidth: 'clamp(320px, 30vw, 420px)',
            }}
          >
            Add your niche, rates, and services.
          </p>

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
              alt="Build Your Profile"
              className="w-full h-full object-contain"
            />
          </div>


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

