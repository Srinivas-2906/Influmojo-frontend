'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { CampaignCardProps } from './CampaignCard.types';

export const CampaignCard = ({
  campaign,
  onApply,
  onView,
  onToggleLike,
  className,
}: CampaignCardProps) => {
  const formatCurrency = (amount: number) => {
    return `₹${amount}K`;
  };

  const handleApply = () => {
    onApply?.(campaign.id);
  };

  const handleView = () => {
    onView?.(campaign.id);
  };

  const handleToggleLike = () => {
    onToggleLike?.(campaign.id);
  };

  return (
    <div
      className={cn(
        'flex-shrink-0 overflow-hidden relative',
        'bg-[#F8F4E8]', // Light beige background
        className
      )}
      style={{
        borderRadius: '24px',
        width: 'calc((100% - 48px) / 3)', // 3 cards with gaps
        minHeight: 'clamp(380px, 56.83vh, 420px)', // 420/739 = 56.83vh
      }}
    >
      {/* SVG Background Decoration - Bottom Right */}
      <svg
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: 'clamp(120px, 12.5vw, 180px)',
          height: 'clamp(120px, 24.36vh, 180px)',
        }}
        viewBox="0 0 207 203"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g opacity="0.05">
          <path d="M24.5536 12.6475C29.5035 12.6475 33.5582 14.2448 36.7528 17.4218C39.9299 20.5989 41.5272 24.6711 41.5272 29.621C41.5272 34.5709 39.9299 38.6256 36.7528 41.8202C33.5758 44.9973 29.5035 46.5946 24.5536 46.5946C19.6037 46.5946 15.549 45.0148 12.3544 41.8202C9.17738 38.6256 7.58008 34.5533 7.58008 29.6035C7.58008 24.6536 9.17738 20.5989 12.3544 17.4218C15.5315 14.2448 19.6037 12.6475 24.5536 12.6475Z" fill="#20536D"/>
          <path d="M207.594 133.27V203.077H173.735V133.55C173.735 126.266 171.506 120.421 167.065 115.963C162.659 111.522 156.691 109.345 149.231 109.345C141.771 109.345 135.803 111.522 131.275 115.963C126.746 120.421 124.482 126.266 124.482 133.55V144.609C124.482 148.067 126.325 151.244 129.291 152.964L144.088 161.512L129.309 170.025C126.307 171.745 124.482 174.922 124.482 178.38V203.095H90.675V178.661C90.675 175.203 88.832 172.009 85.848 170.288L70.6122 161.512L85.8655 152.683C88.8495 150.963 90.675 147.786 90.675 144.328V133.55C90.675 126.266 88.4458 120.421 84.0049 115.963C79.5641 111.522 73.6312 109.345 66.1713 109.345C58.7114 109.345 52.7259 111.522 48.2148 115.963C43.6862 120.421 41.4219 126.266 41.4219 133.55V203.077H7.58008V54.8262H41.4394V85.0872C45.5994 82.1383 50.2509 79.8214 55.3763 78.0836C60.5018 76.3283 66.0133 75.4858 71.9111 75.4858C79.1955 75.4858 85.9709 76.8023 92.2197 79.4001C98.486 81.9979 103.945 85.7015 108.649 90.5812C113.669 85.7191 119.637 82.0154 126.606 79.4001C133.539 76.8023 141.069 75.4858 149.231 75.4858C157.393 75.4858 165.573 76.9076 172.664 79.7687C179.791 82.6474 185.952 86.6143 191.165 91.7573C196.36 96.8651 200.433 102.973 203.259 110.1C206.137 117.226 207.594 124.967 207.594 133.27Z" fill="#20536D"/>
        </g>
      </svg>

      {/* Card Content */}
      <div className="p-6 md:p-8 relative z-10">
        {/* Header Row: Image + Title/Location + Heart Icon */}
        <div className="relative">
          <div className="flex items-start gap-3 mb-6">
            {/* Influencer Image */}
            <div
              className="rounded-xl overflow-hidden flex-shrink-0"
              style={{
                width: 'clamp(58px, 9vh, 78px)',
                height: 'clamp(58px, 9vh, 78px)',
              }}
            >
              <Image
                src={campaign.influencerImage}
                alt={campaign.brand}
                width={78}
                height={78}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Title and Location */}
            <div 
              className="flex-1 min-w-0 flex flex-col justify-between"
              style={{ 
                height: 'clamp(58px, 9vh, 78px)',
                alignSelf: 'stretch',
              }}
            >
              <h3 
                className="font-poppins font-bold"
                style={{
                  fontSize: 'clamp(15px, 2.5vh, 20px)',
                  lineHeight: '140%',
                  marginTop: 0,
                  marginBottom: 'clamp(8px, 1.2vh, 12px)',
                  color: '#20536D',
                }}
              >
                Paytm Influencer <br /> Marketing Campaign
              </h3>
              <div className="flex items-center gap-2 flex-wrap">
                <p 
                  className="font-poppins"
                  style={{
                    fontSize: 'clamp(11px, 1.8vh, 13px)',
                    lineHeight: '140%',
                    margin: 0,
                    color: '#1A79A0',
                    fontWeight: 500,
                  }}
                >
                  By {campaign.brand} | {campaign.location}
                </p>
              </div>
            </div>
          </div>

          {/* Heart Icon - Absolutely positioned top right */}
          <button
            onClick={handleToggleLike}
            className="absolute right-0 -top-2 rounded-full flex items-center justify-center transition-all hover:opacity-80"
            style={{
              width: 'clamp(24px, 3.5vh, 30px)',
              height: 'clamp(24px, 3.5vh, 30px)',
              background: 'white',
              border: 'none',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              top: '1px',
            }}
          >
            <img
              src="/assets/icons/like-camp.svg"
              alt="Like"
              style={{
                width: 'clamp(16px, 2.43vh, 18px)',
                height: 'clamp(15px, 2.3vh, 17px)',
                display: 'block',
                margin: '0 auto',
              }}
            />
          </button>
        </div>

        {/* Trending Badge */}
        {campaign.isTrending && (
          <div
            className="absolute"
            style={{
              top: '-1px',
              right: 'clamp(24px, 4vw, 40px)',
              width: 'clamp(96px, 15vw, 124px)',
              height: 'clamp(26px, 4.2vh, 32px)',
            }}
          >
            <img
              src="/assets/media/images/trending layout.png"
              alt="Trending badge"
              className="w-full h-full object-contain"
            />
            <span
              className="absolute inset-0 flex items-center justify-center text-white font-Roboto font-semibold uppercase tracking-wide"
              style={{ fontSize: 'clamp(12px, 1.8vh, 14px)' }}
            >
              Trending
            </span>
          </div>
        )}

        <div className="mb-8"></div>

        {/* Description */}
        <p 
          className="font-poppins mb-8"
          style={{
            fontSize: 'clamp(13px, 2vh, 15px)',
            lineHeight: '180%',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
            color: '#20536D',
            fontWeight: 500,
          } as React.CSSProperties}
        >
          {campaign.description}
        </p>

        {/* Metrics: Budget, Duration, Applied */}
        <div className="flex items-center justify-center mb-8">
          {/* Budget */}
          <div className="flex-1 flex flex-col items-center py-4" style={{ borderRight: '1px solid #20536D33', height: 'clamp(50px, 8.12vh, 60px)', justifyContent: 'center' }}>
            <div className="flex items-center mb-2" style={{ gap: '4px' }}>
              <img
                src="/assets/icons/budget-camp-ic.png"
                alt="Budget"
                style={{
                  width: 'clamp(20px, 3vh, 24px)',
                  height: 'clamp(20px, 3vh, 24px)',
                }}
              />
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(10px, 1.6vh, 12px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Budget
              </span>
            </div>
            <span 
              className="font-poppins font-bold text-center"
              style={{ 
                fontSize: 'clamp(10px, 1.6vh, 12px)',
                color: '#20536D',
                lineHeight: '140%',
              }}
            >
              {formatCurrency(campaign.budgetMin)} to {formatCurrency(campaign.budgetMax)}
            </span>
          </div>

          {/* Duration */}
          <div className="flex-1 flex flex-col items-center py-4" style={{ borderRight: '1px solid #20536D33', height: 'clamp(50px, 8.12vh, 60px)', justifyContent: 'center' }}>
            <div className="flex items-center mb-2" style={{ gap: '4px' }}>
              <img
                src="/assets/icons/duration-camp-ic.png"
                alt="Duration"
                style={{
                  width: 'clamp(20px, 3vh, 24px)',
                  height: 'clamp(20px, 3vh, 24px)',
                }}
              />
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(10px, 1.6vh, 12px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Duration
              </span>
            </div>
            <span 
              className="font-poppins font-bold text-center"
              style={{ 
                fontSize: 'clamp(10px, 1.6vh, 12px)',
                color: '#20536D',
                lineHeight: '140%',
              }}
            >
              {campaign.duration}
            </span>
          </div>

          {/* Applied */}
          <div className="flex-1 flex flex-col items-center py-4" style={{ height: 'clamp(50px, 8.12vh, 60px)', justifyContent: 'center' }}>
            <div className="flex items-center mb-2" style={{ gap: '4px' }}>
              <img
                src="/assets/icons/applied-camp-ic.png"
                alt="Applied"
                style={{
                  width: 'clamp(20px, 3vh, 24px)',
                  height: 'clamp(20px, 3vh, 24px)',
                }}
              />
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(10px, 1.6vh, 12px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Applied
              </span>
            </div>
            <span 
              className="font-poppins font-bold text-center"
              style={{ 
                fontSize: 'clamp(10px, 1.6vh, 12px)',
                color: '#20536D',
                lineHeight: '140%',
              }}
            >
              {campaign.applied}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Apply Button */}
          <button
            onClick={handleApply}
            className="w-full font-poppins font-semibold text-white transition-all hover:opacity-90"
            style={{
              padding: 'clamp(10px, 2vh, 14px)',
              background: '#F37135',
              fontSize: 'clamp(11px, 1.8vh, 13px)',
              borderRadius: '12px',
            }}
          >
            Collab
          </button>
        </div>
      </div>
    </div>
  );
};

