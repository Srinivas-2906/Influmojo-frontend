'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { PillButtonProps } from './PillButton.types';

export const PillButton = ({ 
  children, 
  variant = 'primary',
  className,
  ...props 
}: PillButtonProps) => {
  const variantClasses = {
    primary: 'bg-secondary text-white',
    secondary: 'bg-tertiary text-white',
    outline: 'border-2 border-secondary text-secondary bg-transparent',
  };

  return (
    <button
      className={cn(
        'rounded-[100px] font-poppins font-semibold',
        'transition-all duration-200 hover:opacity-90',
        'px-6 py-2.5',
        variantClasses[variant],
        className
      )}
      style={{
        fontSize: 'clamp(12px, 1.9vw, 14px)',
        lineHeight: 'clamp(18px, 2.84vh, 21px)',
      }}
      {...props}
    >
      {children}
    </button>
  );
};

