'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { HeroTextProps } from './HeroText.types';

export const HeroText = ({ 
  text = "Connect . Create . Collaborate .",
  className 
}: HeroTextProps) => {
  return (
    <h1
      className={cn(
        'font-poppins font-bold text-center',
        className
      )}
      style={{
        width: 'clamp(300px, 59.65vw, 859px)',   // 859/1440 = 59.65vw
        fontSize: 'clamp(32px, 7.31vh, 54px)',    // 54/739 = 7.31vh
        lineHeight: '100%',
        letterSpacing: '0%',
        color: '#F8F4E8',  // Cream/beige color
      }}
    >
      {text}
    </h1>
  );
};

