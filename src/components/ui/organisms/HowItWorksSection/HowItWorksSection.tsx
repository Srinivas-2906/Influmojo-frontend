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

        <div className="relative w-full h-full max-w-[1440px] mx-auto px-4 md:px-[40px]">
          <button
            className="absolute font-roboto font-semibold text-white transition-all hover:opacity-90"
            style={{
              top: 'clamp(36px, 5.73vh, 44px)',
              left: '40px',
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
              top: 'clamp(88px, 13.93vh, 107px)',
              left: '40px',
              fontSize: 'clamp(24px, 3.91vh, 30px)',
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0%',
              color: '#20536D',
              maxWidth: 'clamp(590px, 52.49vw, 717px)',
            }}
          >
            From Scroll to Collab Your Success Starts Here.
          </h2>

          <div
            className="absolute font-roboto"
            style={{
              top: 'clamp(143px, 22.53vh, 173px)',
              left: '40px',
              fontSize: 'clamp(260px, 52.08vh, 400px)',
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
              top: 'clamp(190px, 30.21vh, 232px)',
              left: 'clamp(16px, 17.13vw, 234px)',
              right: 'clamp(305px, 35vw, 478px)',
              fontSize: 'clamp(24px, 3.91vh, 30px)',
              fontWeight: 700,
              lineHeight: '100%',
              letterSpacing: '0%',
              color: '#F37135',
            }}
          >
            Build Your Profile
          </h3>

          <p
            className="absolute font-roboto z-10"
            style={{
              top: 'clamp(230px, 36.59vh, 281px)',
              left: 'clamp(16px, 17.13vw, 234px)',
              right: 'clamp(305px, 35vw, 478px)',
              fontSize: 'clamp(18px, 3.13vh, 24px)',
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
            className="absolute"
            style={{
              top: '7.5%',
              right: '19%',
              width: '8.64%',
              height: '21.7%',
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

