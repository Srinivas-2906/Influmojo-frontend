'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SignupNavbar } from '@/components/ui/organisms/SignupNavbar';
import { OtpModal } from '@/components/features/auth/OtpModal';
import { SearchBar } from '@/components/ui/molecules/SearchBar';
import { HeroText } from '@/components/ui/atoms/HeroText';
import { HeroSectionProps } from './HeroSection.types';

export const HeroSection = ({
  backgroundImage,
  title,
  subtitle,
  showNavbar = true,
  showLoginModal = true,
  showSearchBar = false,
  showHeroText = false,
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

  const handleSearch = (value: string) => {
    console.log('Search:', value);
  };

  const handleFilter = () => {
    console.log('Filter clicked');
  };

  return (
    <div
      className={cn('relative flex h-screen w-full overflow-hidden', className)}
    >
      {/* Background Container - with conditional blur */}
      <div
        className="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat transition-all duration-300"
        style={{
          backgroundImage: backgroundImage ? `url('${backgroundImage}')` : 'none',
          filter: showLogin ? 'blur(25px)' : 'none',
          transform: showLogin ? 'scale(1.1)' : 'none',
        }}
      />

      {/* Linear Gradient Overlay - Bottom Dark Shade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, transparent 50%, rgba(0, 0, 0, 0.3) 70%, rgba(0, 0, 0, 0.6) 100%)',
          zIndex: 10,
        }}
      />

      {/* Content - with conditional blur */}
      <div
        className="absolute inset-0 flex h-full w-full flex-col items-center justify-center px-4 transition-all duration-300 pointer-events-none"
        style={{
          filter: showLogin ? 'blur(25px)' : 'none',
        }}
      >
        <div className="text-center text-white pointer-events-none">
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

      {/* Search Bar - Centered horizontally, positioned vertically from Figma */}
      {showSearchBar && (
        <div
          className="absolute left-1/2 -translate-x-1/2 transition-all duration-300 pointer-events-auto"
          style={{
            zIndex: 30,
            top: 'clamp(380px, 62vh, 490px)',
            filter: showLogin ? 'blur(25px)' : 'none',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
          </motion.div>
        </div>
      )}

      {/* Hero Text - "Connect. Create. Collaborate." - Centered */}
      {showHeroText && (
        <div
          className="absolute left-1/2 -translate-x-1/2 transition-all duration-300 pointer-events-none"
          style={{
            zIndex: 25,
            top: 'clamp(460px, 70vh, 570px)',
            filter: showLogin ? 'blur(25px)' : 'none',
          }}
        >
          <HeroText />
        </div>
      )}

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
      <div className="relative flex h-full w-full flex-col pointer-events-none" style={{ zIndex: 50 }}>
        {/* Navigation - Always on top */}
        {showNavbar && (
          <div className="pointer-events-auto">
            <SignupNavbar onLoginClick={handleLoginClick} />
          </div>
        )}
      </div>

      {/* Login Modal - appears when Login button is clicked */}
      {showLoginModal && showLogin && (
        <OtpModal onClose={handleCloseModal} />
      )}
    </div>
  );
};

