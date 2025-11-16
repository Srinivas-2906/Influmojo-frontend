'use client';

import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { OtpVerificationCard } from '../OtpVerificationCard';
import { OtpVerificationModalProps } from './OtpVerificationModal.types';

export const OtpVerificationModal: React.FC<OtpVerificationModalProps> = ({
  isOpen,
  onClose,
  className,
  cardClassName,
  onEditInfo,
  ...cardProps
}) => {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4 sm:px-6"
      onClick={handleBackdropClick}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className={cn(
          'relative z-10 w-full max-w-[420px] flex flex-col items-center',
          className
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close OTP verification"
          className="absolute -top-6 -right-6 grid place-items-center rounded-full border border-white/80 text-white/90 hover:text-white hover:bg-white/10 transition-all"
          style={{
            width: 'clamp(28px, 4vw, 32px)',
            height: 'clamp(28px, 4vw, 32px)',
          }}
        >
          ✕
        </button>

        <OtpVerificationCard
          {...cardProps}
          onEditInfo={onEditInfo ?? onClose}
          className={cn('shadow-medium', cardClassName)}
        />
      </div>
    </div>
  );
};

