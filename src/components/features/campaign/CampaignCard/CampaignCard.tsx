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
        'flex-shrink-0 overflow-hidden',
        'bg-[#F8F4E8]', // Light beige background
        className
      )}
      style={{
        borderRadius: '24px',
        width: 'calc((100% - 48px) / 3)', // 3 cards with gaps
        minHeight: '420px',
      }}
    >
      {/* Card Content */}
      <div className="p-6 md:p-8">
        {/* Header Row: Image + Title/Location + Heart Icon */}
        <div className="relative">
          <div className="flex items-start gap-3 mb-4">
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
                className="font-poppins font-bold text-textDark"
                style={{
                  fontSize: 'clamp(15px, 2.5vh, 20px)',
                  lineHeight: '140%',
                  marginTop: 0,
                  marginBottom: 0,
                }}
              >
                Paytm Influencer <br /> Marketing Campaign
              </h3>
              <div className="flex items-center gap-2 flex-wrap">
                <p 
                  className="font-poppins text-tertiary"
                  style={{
                    fontSize: 'clamp(11px, 1.8vh, 13px)',
                    lineHeight: '140%',
                    margin: 0,
                  }}
                >
                  By {campaign.brand} | {campaign.location}
                </p>
                {/* Trending Badge */}
                {campaign.isTrending && (
                  <div
                    className="rounded-full font-poppins font-semibold text-white"
                    style={{
                      padding: '2px 7px',
                      background: '#F37135',
                      fontSize: 'clamp(6px, 0.9vh, 8px)',
                    }}
                  >
                    Trending
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Heart Icon - Absolutely positioned top right */}
          <button
            onClick={handleToggleLike}
            className="absolute right-0 rounded-full flex items-center justify-center transition-all hover:opacity-80"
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
                width: '18px',
                height: '17px',
                display: 'block',
                margin: '0 auto',
              }}
            />
          </button>
        </div>

        <div className="mb-8"></div>

        {/* Description */}
        <p 
          className="font-poppins text-textGray mb-8"
          style={{
            fontSize: 'clamp(13px, 2vh, 15px)',
            lineHeight: '180%',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
          } as React.CSSProperties}
        >
          {campaign.description}
        </p>

        {/* Metrics: Budget, Duration, Applied */}
        <div className="flex items-center gap-6 mb-8" style={{ flexWrap: 'wrap' }}>
          {/* Budget */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/icons/budget-camp-ic.png"
              alt="Budget"
              style={{
                width: 'clamp(20px, 3vh, 24px)',
                height: 'clamp(20px, 3vh, 24px)',
              }}
            />
            <div className="flex flex-col">
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(9px, 1.4vh, 11px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Budget
              </span>
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(10px, 1.6vh, 12px)',
                  color: '#20536D',
                  lineHeight: '140%',
                }}
              >
                {formatCurrency(campaign.budgetMin)} to {formatCurrency(campaign.budgetMax)}
              </span>
            </div>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/icons/duration-camp-ic.png"
              alt="Duration"
              style={{
                width: 'clamp(20px, 3vh, 24px)',
                height: 'clamp(20px, 3vh, 24px)',
              }}
            />
            <div className="flex flex-col">
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(9px, 1.4vh, 11px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Duration
              </span>
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(10px, 1.6vh, 12px)',
                  color: '#20536D',
                  lineHeight: '140%',
                }}
              >
                {campaign.duration}
              </span>
            </div>
          </div>

          {/* Applied */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/icons/applied-camp-ic.png"
              alt="Applied"
              style={{
                width: 'clamp(20px, 3vh, 24px)',
                height: 'clamp(20px, 3vh, 24px)',
              }}
            />
            <div className="flex flex-col">
              <span 
                className="font-poppins font-bold"
                style={{ 
                  fontSize: 'clamp(9px, 1.4vh, 11px)',
                  color: '#F37135',
                  lineHeight: '140%',
                }}
              >
                Applied
              </span>
              <span 
                className="font-poppins font-bold"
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
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Apply Button */}
          <button
            onClick={handleApply}
            className="flex-1 font-poppins font-semibold text-white transition-all hover:opacity-90"
            style={{
              padding: 'clamp(10px, 2vh, 14px)',
              background: '#F37135',
              fontSize: 'clamp(11px, 1.8vh, 13px)',
              borderRadius: '10px',
            }}
          >
            Apply
          </button>

          {/* View Button */}
          <button
            onClick={handleView}
            className="flex-1 font-poppins font-semibold text-secondary transition-all hover:opacity-90"
            style={{
              padding: 'clamp(10px, 2vh, 14px)',
              background: 'white',
              border: '2px solid #F37135',
              color: '#F37135',
              fontSize: 'clamp(11px, 1.8vh, 13px)',
              borderRadius: '10px',
            }}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

