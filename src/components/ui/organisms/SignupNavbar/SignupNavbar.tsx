"use client";
import React, { useState } from "react";
import Link from "next/link";
import { SignupNavbarProps } from "./SignupNavbar.types";

export const SignupNavbar = ({ onClose, onLoginClick, className = "" }: SignupNavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", enabled: true },
    { label: "Influencer", href: "/signup-influencer", isActive: true, enabled: true },
    { label: "Brand", href: "/brand", isActive: true, disabled: true },
    { label: "About Us", href: "/about", disabled: true },
    { label: "Support", href: "/support", hasDropdown: true, disabled: true },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 w-full ${className}`} 
      style={{ 
        position: 'fixed', // Explicit for Safari
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        zIndex: 50,
        paddingTop: 'clamp(12px, 3.13vh, 24px)',
        transform: 'translate3d(0, 0, 0)', // Better Safari support than translateZ(0)
        WebkitTransform: 'translate3d(0, 0, 0)',
        willChange: 'transform',
        WebkitBackfaceVisibility: 'hidden',
        backfaceVisibility: 'hidden',
        WebkitFontSmoothing: 'antialiased', // Better text rendering in Safari
        isolation: 'isolate', // Create new stacking context for Safari
        visibility: 'visible', // Ensure visibility in Safari
        opacity: 1, // Ensure opacity in Safari
      }}
    >
      {/* Outer pill bar (responsive width + cap) */}
      <div className="mx-auto px-4 md:px-[60px] 2xl:px-[80px]" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        <div
          className="
            mx-auto rounded-[100px]
            flex items-center overflow-visible relative
          "
          style={{
            width: "100%",
            maxWidth: 'min(1440px, 95vw)', // Match section content width
            height: 'clamp(60px, 9.38vh, 72px)', // Increased height
            background: `
              linear-gradient(0deg, rgba(248, 244, 232, 0.09), rgba(248, 244, 232, 0.09)),
              linear-gradient(0deg, rgba(68, 68, 68, 0.18), rgba(68, 68, 68, 0.18))
            `,
            backdropFilter: 'blur(50px)',
            WebkitBackdropFilter: 'blur(50px)',
            // Fallback for Safari when backdrop-filter doesn't work
            backgroundColor: 'rgba(68, 68, 68, 0.3)',
            border: '2px solid #FFFFFF',
            borderRadius: '100px',
          }}
        >
        
          {/* inner content */}
          <div 
            className="flex w-full items-center justify-between"
        style={{
              gap: "clamp(8px, 2vw, 24px)",
              paddingTop: "clamp(8px, 1.04vh, 12px)", // Increased vertical padding
              paddingBottom: "clamp(8px, 1.04vh, 12px)", // Increased vertical padding
              paddingLeft: "4px", // Minimal padding - hugs left
              paddingRight: "4px", // Minimal padding - hugs right
            }}
          >

            {/* LEFT — logo chip (responsive) */}
            <div
              className="
                rounded-[109.94px]
                bg-[linear-gradient(98.76deg,#E23F14_24.98%,#F37135_100.33%)]
                flex items-center justify-center
              "
              style={{
                height: 'clamp(48px, 7.5vh, 56px)', // Increased height
                minWidth: 'auto', // Auto width
                padding: 'clamp(4px, 0.81vh, 6px) clamp(14px, 1.25vw, 18px)', // Slightly increased padding
                gap: 'clamp(8px, 1.35vh, 10px)', // Slightly increased gap
              }}
            >
              <img
                src="/assets/logo/Main Logo.png"
                alt="Influmojo"
                className="object-contain"
                style={{
                  height: "clamp(32px, 5vh, 40px)", // Increased logo size
                  width: "auto",
                }}
              />
        </div>
        
            {/* CENTER — nav + store badges (responsive) */}
            <div 
              className="hidden lg:flex items-center"
              style={{
                gap: "clamp(16px, 3vw, 56px)",
              }}
            >
              {/* nav */}
              <nav
                className="flex items-center"
                role="navigation"
                aria-label="Main navigation"
                style={{
                  gap: "clamp(6px, 0.88vw, 12px)", // Reduced gap between items
                }}
              >
                {navItems.map((item) => {
                  const isEnabled = item.enabled === true;
                  const base =
                    "font-roboto font-bold transition-colors duration-200 flex items-center justify-center";
                  const active =
                    "bg-[linear-gradient(98.37deg,#E23F14_24.73%,#F37135_100%)] rounded-[109.94px] text-white";
                  const normal = "text-white/90 hover:text-white";
                  
                  const commonStyle: React.CSSProperties = {
                    height: item.isActive ? 'clamp(20px, 2.99vh, 23px)' : 'auto',
                    fontSize: 'clamp(13px, 2.08vh, 16px)',
                    fontWeight: 700,
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    padding: item.isActive ? 'clamp(2px, 0.27vh, 2px) clamp(10px, 0.83vw, 12px)' : 'clamp(3px, 0.54vh, 4px) clamp(6px, 0.56vw, 8px)',
                    gap: item.isActive ? 'clamp(9px, 1.49vh, 10.99px)' : 'clamp(6px, 1.08vh, 8px)',
                    minWidth: 'auto',
                    cursor: isEnabled ? "pointer" : "default",
                    pointerEvents: isEnabled ? "auto" : "none",
                  } as React.CSSProperties;
                  
                  const dropdownIcon = item.hasDropdown && (
                    <svg
                      className="ml-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                      style={{
                        width: 'clamp(10px, 1.56vh, 12px)',
                        height: 'clamp(10px, 1.56vh, 12px)',
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  );
                  
                  if (isEnabled) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={`${base} ${item.isActive ? active : normal}`}
                        style={commonStyle}
                      >
                        {item.label}
                        {dropdownIcon}
                      </Link>
                    );
                  }
                  
                  // Disabled items - use span with original colors but no click
                  return (
                    <span
                      key={item.label}
                      className={`${base} ${item.isActive ? active : normal}`}
                      style={commonStyle}
                    >
                      {item.label}
                      {dropdownIcon}
                    </span>
                  );
                })}
              </nav>

              {/* store badges — responsive */}
              <div 
                className="hidden xl:flex items-center"
                style={{
                  gap: "clamp(8px, 1vw, 12px)",
                }}
              >
                <img
                  src="/assets/icons/gplay.png"
                  alt="Get it on Google Play"
                  className="object-contain"
                  style={{
                    height: "clamp(20px, 2.5vw, 29px)",
                    width: "auto",
                  }}
                />
                <img
                  src="/assets/icons/appstore.png"
                  alt="Download on the App Store"
                  className="object-contain"
                  style={{
                    height: "clamp(20px, 2.5vw, 29px)",
                    width: "auto",
                  }}
                />
              </div>
            </div>

            {/* RIGHT — login chip (responsive) & hamburger */}
            <div 
              className="flex items-center"
              style={{
                gap: "clamp(4px, 1vw, 8px)",
              }}
            >
              <button
                onClick={onLoginClick}
                className="
                  rounded-[109.94px]
                  text-white font-poppins font-semibold
                  bg-[linear-gradient(98.76deg,#E23F14_24.98%,#F37135_100.33%)]
                  hover:opacity-90 focus-visible:ring-2 focus-visible:ring-secondary
                  flex items-center justify-center
                "
                style={{
                  height: 'clamp(48px, 7.5vh, 56px)', // Increased height - same as logo
                  minWidth: 'auto', // Auto width - hugs content
                  padding: 'clamp(4px, 0.81vh, 6px) clamp(20px, 1.67vw, 24px)', // Increased padding
                  fontSize: 'clamp(16px, 2.6vh, 20px)', // Increased font size
                }}
              >
                Login
              </button>

              {/* mobile menu button */}
              <button
                className="lg:hidden text-white hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                style={{
                  padding: "clamp(4px, 0.5vw, 8px)",
                }}
              >
                <svg 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{
                    width: "clamp(20px, 2.5vw, 24px)",
                    height: "clamp(20px, 2.5vw, 24px)",
                  }}
                >
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden px-4 md:px-[60px] mt-2">
          <div className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-[10px] shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
            <nav className="space-y-2 p-4">
              {navItems.map((item) => {
                const isEnabled = item.enabled === true;
                const active =
                  "bg-[linear-gradient(98.76deg,#E23F14_24.73%,#F37135_100%)] rounded-[110px] text-white";
                const normal = "text-white hover:text-secondary";
                
                const commonClassName = `block rounded-lg px-3 py-2 font-poppins font-semibold ${item.isActive ? active : normal}`;
                const commonStyle: React.CSSProperties = {
                  cursor: isEnabled ? "pointer" : "default",
                  pointerEvents: isEnabled ? "auto" : "none",
                } as React.CSSProperties;
                
                if (isEnabled) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={commonClassName}
                      style={commonStyle}
                    >
                      {item.label}
                    </Link>
                  );
                }
                
                // Disabled items - use span with original colors but no click
                return (
                  <span
                    key={item.label}
                    className={commonClassName}
                    style={commonStyle}
                  >
                    {item.label}
                  </span>
                );
              })}
              <div className="pt-3 space-y-2">
                <img src="/assets/icons/gplay.png" alt="Google Play" style={{ height: 'clamp(24px, 3.92vh, 29px)', width: 'auto' }} className="object-contain" />
                <img src="/assets/icons/appstore.png" alt="App Store" style={{ height: 'clamp(24px, 3.92vh, 29px)', width: 'auto' }} className="object-contain" />
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Optional close button hook */}
      {onClose && (
        <div className="absolute right-4 top-4">
            <button
              onClick={onClose}
            className="grid h-8 w-8 place-items-center text-white hover:text-secondary"
              aria-label="Close"
            >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            </button>
        </div>
      )}
    </nav>
  );
};

