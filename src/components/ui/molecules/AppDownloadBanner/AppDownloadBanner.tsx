'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { AppDownloadBannerProps } from './AppDownloadBanner.types';

export const AppDownloadBanner: React.FC<AppDownloadBannerProps> = ({
  className,
  containerClassName,
  bannerClassName,
  bannerStyle,
  message = 'No DMs. No Delays. No Middlemen. Just verified collabs and guaranteed payments.',
}) => {
  return (
    <div className={cn('flex w-full justify-center', className)}>
      <div
        className={cn('relative w-full px-4 md:px-[40px] 2xl:px-[60px]', containerClassName)}
        style={{ maxWidth: 'min(1920px, 100vw)' }}
      >
        <div
          className={cn('font-roboto-serif font-semibold text-white text-center', bannerClassName)}
          style={{
            borderRadius: '14px',
            background: '#F37135',
            padding: 'clamp(14px, 2.6vh, 22px) clamp(24px, 3.5vw, 48px)',
            fontSize: 'clamp(18px, 2.8vw, 26px)',
            lineHeight: '108%',
            whiteSpace: 'nowrap',
            boxShadow: '0px 10px 24px rgba(243, 113, 53, 0.35)',
            marginRight: 'clamp(-32px, -4vw, 0px)',
            ...bannerStyle,
          }}
        >
          {message}
        </div>
      </div>
    </div>
  );
};

