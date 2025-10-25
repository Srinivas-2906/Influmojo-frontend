'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { PlatformFilterProps } from './PlatformFilter.types';

const platforms = [
  { id: 'youtube', name: 'YouTube', icon: '▶️', bgColor: 'bg-[#0F4C5C]', textColor: 'text-white' },
  { id: 'instagram', name: 'Instagram', icon: '📷', bgColor: 'bg-white', textColor: 'text-black' },
  { id: 'facebook', name: 'Facebook', icon: 'f', bgColor: 'bg-white', textColor: 'text-black' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'in', bgColor: 'bg-white', textColor: 'text-black' },
];

export const PlatformFilter = ({ 
  selectedPlatform = 'youtube',
  onPlatformChange,
  className 
}: PlatformFilterProps) => {
  return (
    <div className={cn('flex gap-4 flex-wrap', className)}>
      {platforms.map((platform) => {
        const isSelected = selectedPlatform === platform.id;
        
        return (
          <button
            key={platform.id}
            onClick={() => onPlatformChange?.(platform.id)}
            className={cn(
              'rounded-[100px] font-poppins font-semibold',
              'px-6 py-3 flex items-center gap-3',
              'transition-all duration-200 hover:opacity-90',
              'border-2',
              platform.bgColor,
              platform.textColor,
              isSelected ? 'border-secondary' : 'border-transparent'
            )}
            style={{
              fontSize: '16px',
              lineHeight: '24px',
            }}
          >
            <span className="text-xl">{platform.icon}</span>
            <span>{platform.name}</span>
          </button>
        );
      })}
    </div>
  );
};

