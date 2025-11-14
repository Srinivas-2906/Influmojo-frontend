"use client";
import React, { useState } from "react";
import Link from "next/link";
import { NavbarProps } from "./Navbar.types";

export const Navbar = ({ onClose, onLoginClick, className = "" }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", disabled: true },
    { label: "Influencer", href: "/signup-influencer", isActive: true, enabled: true },
    { label: "Brand", href: "/brand", isActive: true, disabled: true },
    { label: "About Us", href: "/about", disabled: true },
    { label: "Insights", href: "/insights", hasDropdown: true, disabled: true },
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
        paddingTop: 'clamp(12px, 2vw, 24px)',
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
            height: "clamp(48px, 6vw, 60px)",
            background: "linear-gradient(135deg, rgba(68, 68, 68, 0.15) 0%, rgba(100, 100, 100, 0.12) 50%, rgba(68, 68, 68, 0.15) 100%)",
            backdropFilter: "blur(60px) saturate(180%)",
            WebkitBackdropFilter: "blur(60px) saturate(180%)",
            // Fallback for Safari when backdrop-filter doesn't work
            backgroundColor: "rgba(68, 68, 68, 0.3)",
            boxShadow: `
              inset 0 1px 1px rgba(255, 255, 255, 0.15),
              inset 0 -1px 1px rgba(0, 0, 0, 0.1)
            `,
          }}
        >
          {/* Gradient border overlay */}
          <div
            className="absolute inset-0 rounded-[100px] pointer-events-none"
            style={{
              background: `
                linear-gradient(90deg,
                  rgba(255, 255, 255, 1) 0%,
                  rgba(255, 255, 255, 0.95) 10%,
                  rgba(255, 255, 255, 0.4) 30%,
                  rgba(255, 255, 255, 0.1) 50%,
                  rgba(255, 255, 255, 0.4) 70%,
                  rgba(255, 255, 255, 0.95) 90%,
                  rgba(255, 255, 255, 1) 100%
                )
              `,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              padding: '2px',
            }}
          />
        
          {/* inner content */}
          <div 
            className="flex w-full items-center justify-between"
        style={{
              gap: "clamp(8px, 2vw, 24px)",
              paddingTop: "clamp(2px, 0.5vw, 4px)",
              paddingBottom: "clamp(2px, 0.5vw, 4px)",
              paddingLeft: "clamp(2px, 0.5vw, 6px)",
              paddingRight: "clamp(2px, 0.5vw, 6px)",
            }}
          >

            {/* LEFT ΓÇö logo chip (responsive) */}
            <div
              className="
                rounded-[110px]
                bg-[linear-gradient(98.76deg,#E23F14_24.98%,#F37135_100.33%)]
                flex items-center justify-center
              "
              style={{
                height: "clamp(40px, 5vw, 52px)",
                padding: "clamp(8px, 1vw, 12px)",
              }}
            >
              <img
                src="/assets/logo/Main Logo.png"
                alt="Influmojo"
                className="object-contain"
                style={{
                  height: "clamp(32px, 4vw, 40px)",
                  width: "clamp(70px, 8vw, 100px)",
                  maxHeight: "100%",
                  maxWidth: "100%",
                }}
              />
        </div>
        
            {/* CENTER ΓÇö nav + store badges (responsive) */}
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
                  gap: "clamp(8px, 1.5vw, 24px)",
                }}
              >
                {navItems.map((item) => {
                  const isEnabled = item.enabled === true;
                  const base =
                    "font-poppins font-semibold transition-colors duration-200 flex items-center";
                  const active =
                    "bg-[linear-gradient(98.76deg,#E23F14_24.73%,#F37135_100%)] rounded-[110px] text-white";
                  const normal = !isEnabled 
                    ? "text-white/50 cursor-not-allowed" 
                    : "text-white/90 hover:text-white cursor-pointer";
                  
                  const commonStyle = {
                    fontSize: "clamp(12px, 1.2vw, 16px)",
                    padding: "clamp(4px, 0.5vw, 8px) clamp(8px, 1vw, 12px)",
                    cursor: !isEnabled ? "not-allowed" : "pointer",
                  };
                  
                  const dropdownIcon = item.hasDropdown && (
                    <svg
                      className="ml-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                      style={{
                        width: "clamp(12px, 1vw, 16px)",
                        height: "clamp(12px, 1vw, 16px)",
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
                  
                  // Disabled items - use span instead of anchor
                  return (
                    <span
                      key={item.label}
                      className={`${base} ${normal}`}
                      style={commonStyle}
                    >
                      {item.label}
                      {dropdownIcon}
                    </span>
                  );
                })}
              </nav>

              {/* store badges ΓÇö responsive */}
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

            {/* RIGHT ΓÇö login chip (responsive) & hamburger */}
            <div 
              className="flex items-center"
              style={{
                gap: "clamp(4px, 1vw, 8px)",
              }}
            >
              <button
                onClick={onLoginClick}
                className="
                  rounded-[110px]
                  text-white font-poppins font-semibold
                  bg-[linear-gradient(98.76deg,#E23F14_24.98%,#F37135_100.33%)]
                  hover:opacity-90 focus-visible:ring-2 focus-visible:ring-secondary
                  flex items-center justify-center
                "
                style={{
                  height: "clamp(40px, 5vw, 52px)",
                  minWidth: "clamp(80px, 8vw, 113px)",
                  padding: "clamp(8px, 1vw, 24px)",
                  fontSize: "clamp(12px, 1.2vw, 16px)",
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
        <div className="lg:hidden px-4 md:px-[60px] 2xl:px-[80px] mt-2">
          <div className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-[10px] shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
            <nav className="space-y-2 p-4">
              {navItems.map((item) => {
                const isEnabled = item.enabled === true;
                const active =
                  "bg-[linear-gradient(98.76deg,#E23F14_24.73%,#F37135_100%)] rounded-[110px] text-white";
                const normal = !isEnabled 
                  ? "text-white/50 cursor-not-allowed" 
                  : "text-white hover:text-secondary";
                
                const commonClassName = `block rounded-lg px-3 py-2 font-poppins font-semibold ${item.isActive && isEnabled ? active : normal}`;
                const commonStyle = {
                  cursor: !isEnabled ? "not-allowed" : "pointer",
                };
                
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
                
                // Disabled items - use span instead of anchor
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
                <img src="/assets/icons/gplay.png" alt="Google Play" className="h-[29px] w-auto object-contain" />
                <img src="/assets/icons/appstore.png" alt="App Store" className="h-[29px] w-auto object-contain" />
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

