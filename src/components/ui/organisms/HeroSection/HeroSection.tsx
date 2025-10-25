'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/ui/organisms/Navbar';
import { OtpModal } from '@/components/features/auth/OtpModal';
import { HeroSectionProps } from './HeroSection.types';

export const HeroSection = ({
  backgroundImage,
  title,
  subtitle,
  showNavbar = true,
  showLoginModal = true,
  className,
  children,
}: HeroSectionProps) => {
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginClick = () => {
    if (showLoginModal) {
      setShowLogin(true);
    }
  };

  const handleCloseModal = () => {
    setShowLogin(false);
  };

  return (
    <div className={cn('relative min-h-screen overflow-hidden', className)}>
      {/* Background Container - with conditional blur */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-300"
        style={{
          backgroundImage: backgroundImage ? `url('${backgroundImage}')` : 'none',
          filter: showLogin ? 'blur(25px)' : 'none',
          transform: showLogin ? 'scale(1.1)' : 'none',
        }}
      />

      {/* Content - with conditional blur */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 transition-all duration-300"
        style={{
          filter: showLogin ? 'blur(25px)' : 'none',
        }}
      >
        <div className="text-center text-white">
          {title && (
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-lg md:text-xl lg:text-2xl opacity-80 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>

      {/* Dark Overlay - only when modal is shown */}
      {showLogin && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'rgba(0, 0, 0, 0.25)',
          }}
        />
      )}

      {/* Main Content Container */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {/* Navigation - Always on top */}
        {showNavbar && <Navbar onLoginClick={handleLoginClick} />}
      </div>

      {/* Login Modal - appears when Login button is clicked */}
      {showLoginModal && showLogin && (
        <OtpModal onClose={handleCloseModal} />
      )}
    </div>
  );
};

