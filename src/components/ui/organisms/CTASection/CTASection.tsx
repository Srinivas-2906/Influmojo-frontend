'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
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
    <motion.section
      className={cn(
        'relative w-full flex flex-col items-center justify-center overflow-hidden',
        className
      )}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        minHeight: 'clamp(240px, 36vh, 318px)',
        paddingTop: 'clamp(48px, 8vh, 80px)',
        paddingBottom: 'clamp(120px, 18vh, 160px)',
        paddingLeft: 'clamp(16px, 4vw, 48px)',
        paddingRight: 'clamp(16px, 4vw, 48px)',
        background: '#E23F14',
      }}
    >
      {/* Radial blurred background */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[1360px] w-[1360px]"
        style={{
          borderRadius: '1360px',
          background: '#F37135',
          // Safari fixes for filter and transform
          filter: 'blur(194.85000610351562px)',
          WebkitFilter: 'blur(194.85000610351562px)',
          transform: 'translate(-50%, -50%)',
          WebkitTransform: 'translate(-50%, -50%)',
          // Ensure visibility in Safari
          visibility: 'visible',
          opacity: 1,
          // Force hardware acceleration
          willChange: 'transform',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
          // Ensure proper rendering
          zIndex: 0,
        }}
      />
      <div className="pointer-events-none absolute -top-[86px] left-1/2 h-[324px] w-[324px] -translate-x-1/2 opacity-[0.05]">
        <Image
          src="/assets/media/images/landing M.png"
          alt="InfluMojo backdrop emblem"
          fill
          sizes="324px"
          priority={false}
          style={{ objectFit: 'contain' }}
        />
      </div>
      <div className="pointer-events-none absolute top-[193px] left-[188.58px] hidden h-[215px] w-[215px] opacity-[0.05] md:block">
        <Image
          src="/assets/media/images/landing 10k M.png"
          alt="Influencer stat emblem"
          fill
          sizes="215px"
          priority={false}
          style={{ objectFit: 'contain' }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-2" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        <motion.h2
          className="font-roboto-serif font-medium text-center text-white whitespace-normal sm:whitespace-nowrap"
          style={{
            fontSize: 'clamp(20px, 2.2vw, 24px)',
            lineHeight: '100%',
            letterSpacing: '0.02em',
            maxWidth: 'clamp(280px, 38.75vw, 558px)',
          }}
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {heading}
        </motion.h2>

        <motion.div
          className="relative mt-6 flex w-full flex-wrap items-center justify-center gap-4 px-[8px] md:flex-nowrap md:gap-16"
          style={{
            maxWidth: 'min(1200px, 90vw)',
            marginTop: 'clamp(40px, 6.2vh, 64px)',
          }}
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.25 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[324px] w-[324px] -translate-x-1/2 -translate-y-[75%] mix-blend-screen md:-translate-y-[60%]">
            <Image
              src="/assets/media/images/landing M.png"
              alt="CTA background emblem"
              fill
              sizes="324px"
              priority={false}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <button
            onClick={handleInfluencerClick}
            className="relative z-10 w-full max-w-[352px] rounded-[100px] border border-transparent bg-white px-6 py-3 text-center font-roboto font-semibold text-secondary shadow-[4px_4px_4px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-[1.01]"
            style={{
              minHeight: 'clamp(48px, 7.4vh, 68px)',
            }}
          >
            <span className="flex items-center justify-center gap-2 whitespace-nowrap">
              <span
                className="font-medium"
                style={{
                  fontSize: 'clamp(20px, 2.3vw, 34px)',
                  lineHeight: '100%',
                }}
              >
                Join as an
              </span>
              <span
                className="font-semibold"
                style={{
                  fontSize: 'clamp(22px, 2.8vw, 40px)',
                  lineHeight: '100%',
                }}
              >
                Influencer
              </span>
            </span>
          </button>
          <button
            onClick={handleBrandClick}
            className="relative z-10 w-full max-w-[352px] rounded-[100px] border border-transparent bg-white px-6 py-3 text-center font-roboto font-semibold text-secondary shadow-[4px_4px_4px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-[1.01]"
            style={{
              minHeight: 'clamp(48px, 7.4vh, 68px)',
            }}
          >
            <span className="flex items-center justify-center gap-2 whitespace-nowrap">
              <span
                className="font-medium"
                style={{
                  fontSize: 'clamp(20px, 2.3vw, 34px)',
                  lineHeight: '100%',
                }}
              >
                Join as a
              </span>
              <span
                className="font-semibold"
                style={{
                  fontSize: 'clamp(22px, 2.8vw, 40px)',
                  lineHeight: '100%',
                }}
              >
                Brand
              </span>
            </span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};

