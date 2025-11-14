'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { BrandsScrollingSectionProps } from './BrandsScrollingSection.types';

const BRAND_NAMES = [
  { id: 'academy', label: 'Academy' },
  { id: 'alcon', label: 'Alcon' },
  { id: 'asics', label: 'asics' },
  { id: 'atos', label: 'ATOS' },
  { id: 'acer', label: 'acer' },
  { id: 'paytm', label: 'paytm' },
  { id: 'alcon-2', label: 'Alcon' },
];

export const BrandsScrollingSection: React.FC<BrandsScrollingSectionProps> = ({
  className,
}) => {
  return (
    <section
      className={cn('w-full px-4 md:px-[60px] 2xl:px-[80px]', className)}
      style={{
        paddingTop: 'clamp(10px, 1vh, 15px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
        paddingLeft: 'clamp(16px, 4.17vw, 60px)',
        paddingRight: 'clamp(16px, 4.17vw, 60px)',
      }}
    >
      <div className="mx-auto w-full rounded-2xl bg-[#F8F4E8]" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12" style={{ paddingTop: '40px', paddingBottom: '40px', paddingLeft: '48px', paddingRight: '48px' }}>
          {/* Left Section - Stats */}
          <div className="flex w-full flex-col items-start justify-center gap-6 border-b border-tertiary/20 pb-4 md:w-auto md:border-b-0 md:border-r md:pb-0 md:pr-12" style={{ borderRightColor: '#20536D33' }}>
            <div>
              <span className="font-poppins text-[clamp(32px,5vh,48px)] font-bold text-tertiary leading-none">
                500+
              </span>
              <p className="font-poppins text-[clamp(14px,2.2vh,20px)] font-semibold text-tertiary leading-tight">
                Brands
              </p>
            </div>
            <div>
              <span className="font-poppins text-[clamp(32px,5vh,48px)] font-bold text-tertiary leading-none">
                99%
              </span>
              <p className="font-poppins text-[clamp(14px,2.2vh,20px)] font-semibold text-tertiary leading-tight">
                Satisfaction
              </p>
            </div>
          </div>

          {/* Right Section - Auto-scrolling brands */}
          <div className="flex w-full flex-1 flex-col items-start gap-4 min-w-0">
            <span className="font-roboto text-[34px] font-bold leading-[1.2] text-tertiary">
              Trusted by
            </span>
            <div className="w-full min-w-0">
              <div className="relative overflow-hidden rounded-full border-2 border-secondary bg-white px-6 py-4 shadow-soft md:px-10 md:py-5" style={{ borderColor: '#F37135', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
                <div className="flex w-max min-w-full items-center gap-12 pr-[50%] animate-scroll-left md:gap-16">
                  {[...BRAND_NAMES, ...BRAND_NAMES].map((brand, index) => (
                    <span
                      key={`${brand.id}-${index}`}
                      className="whitespace-nowrap font-poppins text-[clamp(24px,2.6vw,36px)] font-semibold text-secondary"
                    >
                      {brand.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        .animate-scroll-left {
          animation: scrollLeft 22s linear infinite;
        }
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

