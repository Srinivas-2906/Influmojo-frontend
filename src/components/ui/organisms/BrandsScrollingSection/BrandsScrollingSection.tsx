'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { BrandsScrollingSectionProps } from './BrandsScrollingSection.types';

export const BrandsScrollingSection = ({ className }: BrandsScrollingSectionProps) => {
  const brandIcons = Array(9).fill('/assets/icons/brand--icons/Frame 179.svg');

  return (
    <section
      className={cn('w-full px-4 md:px-[74px]', className)}
      style={{
        paddingTop: 'clamp(10px, 1vh, 15px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto bg-[#F8F4E8]" style={{ borderRadius: '14px', padding: 'clamp(32px, 5vh, 48px)' }}>
        <div className="flex items-center" style={{ gap: '32px' }}>
          {/* Left Section - Stats */}
          <div className="flex-shrink-0" style={{ borderRight: '1px solid #20536D33' }}>
            <div className="pr-12">
              {/* Stat 1 */}
              <div className="mb-6">
                <div 
                  className="font-poppins font-bold text-tertiary"
                  style={{
                    fontSize: 'clamp(32px, 5vh, 48px)',
                    lineHeight: '120%',
                    marginBottom: 'clamp(2px, 0.4vh, 4px)',
                  }}
                >
                  500+
                </div>
                <div 
                  className="font-poppins font-bold text-tertiary"
                  style={{
                    fontSize: 'clamp(14px, 2.2vh, 20px)',
                    lineHeight: '120%',
                  }}
                >
                  Brands
                </div>
              </div>
              
              {/* Stat 2 */}
              <div>
                <div 
                  className="font-poppins font-bold text-tertiary"
                  style={{
                    fontSize: 'clamp(32px, 5vh, 48px)',
                    lineHeight: '120%',
                    marginBottom: 'clamp(4px, 0.6vh, 8px)',
                  }}
                >
                  99%
                </div>
                <div 
                  className="font-poppins font-bold text-tertiary"
                  style={{
                    fontSize: 'clamp(14px, 2.2vh, 20px)',
                    lineHeight: '120%',
                  }}
                >
                  Satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Scrolling Brands */}
          <div className="flex-1 overflow-hidden">
            {/* Row 1 - Scroll Left */}
            <div 
              className="flex items-center mb-4"
              style={{
                animation: 'scrollLeft 30s linear infinite',
              }}
            >
              {brandIcons.map((icon, index) => (
                  <div 
                  key={`row1-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
              {brandIcons.map((icon, index) => (
                <div
                  key={`row1-dup-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Row 2 - Scroll Right */}
            <div 
              className="flex items-center mb-4"
              style={{
                animation: 'scrollRight 30s linear infinite',
              }}
            >
              {brandIcons.map((icon, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
              {brandIcons.map((icon, index) => (
                <div
                  key={`row2-dup-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Row 3 - Scroll Left */}
            <div 
              className="flex items-center"
              style={{
                animation: 'scrollLeft 30s linear infinite',
              }}
            >
              {brandIcons.map((icon, index) => (
                <div
                  key={`row3-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
              {brandIcons.map((icon, index) => (
                <div
                  key={`row3-dup-${index}`}
                  className="flex-shrink-0"
                  style={{
                    marginRight: 'clamp(12px, 2vw, 24px)',
                  }}
                >
                  <img
                    src={icon}
                    alt={`Brand ${index + 1}`}
                    style={{
                      height: 'clamp(40px, 6vh, 56px)',
                      width: 'auto',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scrollRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

