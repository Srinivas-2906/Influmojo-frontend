'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HeroTextProps } from './HeroText.types';

export const HeroText = ({
  heading = 'Discover. Add to Cart. Collaborate.',
  highlightText = 'No DMs. No Delays. No Middlemen.',
  supportingText = 'Influencer marketing is made as easy as shopping products online.',
  className,
}: HeroTextProps) => {
  return (
    <motion.div
      className={cn(
        'mx-auto flex w-full flex-col items-center gap-5 text-center text-white',
        className,
      )}
      style={{
        maxWidth: 'min(1200px, 95vw)',
        paddingInline: 'clamp(16px, 4vw, 24px)',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h1
        className="font-poppins font-bold leading-none"
        style={{
          fontSize: 'clamp(12px, 4vw, 54px)',
          letterSpacing: '0.5%',
          whiteSpace: 'nowrap',
        }}
      >
        {heading}
      </h1>

      <div className="flex justify-center">
        <span
          className="font-roboto-serif font-semibold text-white bg-secondary px-6 py-1.5 rounded-full shadow-soft"
          style={{
            fontSize: 'clamp(18px, 3.25vh, 24px)',
            lineHeight: '100%',
            letterSpacing: '0.5%',
          }}
        >
          {highlightText}
        </span>
      </div>

      <p
        className="font-roboto font-medium leading-none"
        style={{
          fontSize: 'clamp(16px, 2.71vh, 20px)',
          letterSpacing: '4%',
        }}
      >
        {supportingText}
      </p>
    </motion.div>
  );
};

