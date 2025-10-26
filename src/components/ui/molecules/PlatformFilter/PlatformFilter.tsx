'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { PlatformFilterProps, Platform } from './PlatformFilter.types';

const platforms = [
  { 
    id: 'youtube', 
    name: 'YouTube', 
    icon: '/assets/icons/youtube-fam.png',
    background: '#20536D',
    border: 'none',
    textColor: '#FFFFFF',
  },
  { 
    id: 'instagram', 
    name: 'Instagram', 
    icon: '/assets/icons/insta-fam.png',
    background: '#FFFFFF',
    border: '2px solid #20536D',
    textColor: '#20536D',
  },
  { 
    id: 'facebook', 
    name: 'Facebook', 
    icon: '/assets/icons/facebook-fam.png',
    background: '#FFFFFF',
    border: '2px solid #20536D',
    textColor: '#20536D',
  },
  { 
    id: 'linkedin', 
    name: 'LinkedIn', 
    icon: '/assets/icons/linkedin-fam.png',
    background: '#FFFFFF',
    border: '2px solid #20536D',
    textColor: '#20536D',
  },
];

export const PlatformFilter = ({ 
  selectedPlatform = 'youtube',
  onPlatformChange,
  className 
}: PlatformFilterProps) => {
  return (
    <div 
      className={cn('flex scrollbar-hide', className)}
      style={{
        gap: 'clamp(16px, 1.67vw, 24px)', // Same gap as cards
      }}
    >
      {platforms.map((platform) => {
        const isSelected = selectedPlatform === platform.id;
        
        return (
          <button
            key={platform.id}
            onClick={() => onPlatformChange?.(platform.id as Platform)}
            className="font-poppins font-semibold flex items-center justify-center transition-all duration-200 hover:opacity-90"
            style={{
              width: 'calc((100% - 72px) / 4)', // Same width as cards (4 tabs like 4 cards)
              height: 'clamp(56px, 8.66vh, 64px)', // 64/739 = 8.66vh
              background: platform.background,
              border: platform.border,
              borderRadius: '14px',
              color: platform.textColor,
              fontSize: 'clamp(13px, 2.17vh, 16px)',
              lineHeight: '120%',
              flexShrink: 0, // Don't shrink
              gap: 'clamp(4px, 0.81vh, 6px)', // Reduced gap between icon and text
            }}
          >
            <img
              src={platform.icon}
              alt={platform.name}
              style={{
                width: 'clamp(20px, 3.25vh, 24px)',
                height: 'clamp(20px, 3.25vh, 24px)',
              }}
            />
            <span>{platform.name}</span>
          </button>
        );
      })}
    </div>
  );
};

