'use client';

import React, { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { CampaignCard } from '@/components/features/campaign/CampaignCard';
import { Campaign } from '@/types/campaign';
import { AvailableCampaignsSectionProps } from './AvailableCampaignsSection.types';

export const AvailableCampaignsSection = ({
  onViewAll,
  onApply,
  onView,
  onToggleLike,
  className,
}: AvailableCampaignsSectionProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const CARDS_PER_PAGE = 3;

  // Sample campaign data
  const campaigns: Campaign[] = [
    {
      id: 1,
      title: 'Paytm Influencer Marketing Campaign',
      brand: 'Paytm',
      location: 'Hyderabad',
      description: 'Join the Paytm creator community! Leverage your unique voice to shape content that reaches millions and drives the narrative for India\'s leading digital finance platform.',
      influencerImage: '/assets/campaign-card-img.png',
      budgetMin: 15,
      budgetMax: 30,
      currency: 'INR',
      duration: '1 Month',
      applied: 45,
      isTrending: true,
      isLiked: false,
    },
    {
      id: 2,
      title: 'Paytm Influencer Marketing Campaign',
      brand: 'Paytm',
      location: 'Hyderabad',
      description: 'Join the Paytm creator community! Leverage your unique voice to shape content that reaches millions and drives the narrative for India\'s leading digital finance platform.',
      influencerImage: '/assets/campaign-card-img.png',
      budgetMin: 20,
      budgetMax: 40,
      currency: 'INR',
      duration: '2 Months',
      applied: 32,
      isTrending: true,
      isLiked: true,
    },
    {
      id: 3,
      title: 'Paytm Influencer Marketing Campaign',
      brand: 'Paytm',
      location: 'Hyderabad',
      description: 'Join the Paytm creator community! Leverage your unique voice to shape content that reaches millions and drives the narrative for India\'s leading digital finance platform.',
      influencerImage: '/assets/campaign-card-img.png',
      budgetMin: 10,
      budgetMax: 25,
      currency: 'INR',
      duration: '3 Weeks',
      applied: 28,
      isTrending: true,
      isLiked: false,
    },
    {
      id: 4,
      title: 'Tech Startup Influencer Campaign',
      brand: 'TechCorp',
      location: 'Mumbai',
      description: 'Join the TechCorp creator community! Leverage your unique voice to shape content that reaches millions and drives the narrative for India\'s leading tech platform.',
      influencerImage: '/assets/campaign-card-img.png',
      budgetMin: 20,
      budgetMax: 40,
      currency: 'INR',
      duration: '2 Months',
      applied: 35,
      isTrending: true,
      isLiked: false,
    },
  ];

  const totalPages = Math.ceil(campaigns.length / CARDS_PER_PAGE);

  const scroll = (direction: 'left' | 'right') => {
    const newPage = direction === 'left'
      ? Math.max(0, currentPage - 1)
      : Math.min(totalPages - 1, currentPage + 1);

    if (newPage !== currentPage && scrollContainerRef.current) {
      setCurrentPage(newPage);

      const containerWidth = scrollContainerRef.current.offsetWidth;
      const scrollAmount = newPage * containerWidth;

      scrollContainerRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      className={cn('w-full px-4 md:px-[74px] bg-white', className)}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Available Campaigns Button */}
        <button
          className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{
            width: 'auto',
            height: 'clamp(34px, 5.28vh, 39px)',
            background: '#F37135',
            borderRadius: '100px',
            padding: 'clamp(8px, 1.35vh, 10px) clamp(12px, 1.3vw, 16px)',
            fontSize: 'clamp(12px, 2.17vh, 16px)',
            lineHeight: '120%',
            marginBottom: 'clamp(12px, 2.44vh, 18px)',
          }}
        >
          Available Campaigns
        </button>

        {/* Flex Container - Heading and Controls */}
        <div
          className="flex items-start justify-between"
          style={{
            marginBottom: 'clamp(12px, 2.44vh, 18px)',
          }}
        >
          {/* Left - Heading */}
          <div
            style={{
              maxWidth: 'clamp(500px, 44.44vw, 640px)',
            }}
          >
            <h2
              className="font-poppins font-bold text-tertiary"
              style={{
                fontSize: 'clamp(20px, 4.06vh, 30px)',
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
                marginBottom: '4px',
              }}
            >
              Discover Our Latest High-Impact Campaigns,
            </h2>
            <h3
              className="font-alice text-tertiary"
              style={{
                fontSize: 'clamp(16px, 2.9vh, 22px)', // Reduced
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
              }}
            >
              Real Results, Authentic Stories: Our Work
            </h3>
          </div>

          {/* Right - View All and Arrows */}
          <div
            className="flex items-center flex-shrink-0"
            style={{
              alignSelf: 'flex-end',
            }}
          >
            {/* View All Button */}
            <button
              onClick={onViewAll}
              className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
              style={{
                width: 'auto',
                minWidth: 'clamp(80px, 6.67vw, 96px)',
                height: 'clamp(30px, 4.60vh, 34px)',
                background: '#F37135',
                borderRadius: '100px',
                padding: 'clamp(8px, 1.35vh, 10px) clamp(18px, 1.67vw, 24px)',
                fontSize: 'clamp(10px, 1.62vh, 12px)',
                lineHeight: '120%',
              }}
            >
              View All
            </button>

            {/* Arrow Buttons */}
            <div className="flex ml-4" style={{ gap: 'clamp(8px, 1.11vw, 12px)' }}>
              <button
                onClick={() => scroll('left')}
                disabled={currentPage === 0}
                className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{
                  width: 'clamp(36px, 4.06vh, 40px)',
                  height: 'clamp(36px, 4.06vh, 40px)',
                  background: '#20536D',
                  border: 'none',
                  padding: 0,
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                onClick={() => scroll('right')}
                disabled={currentPage >= totalPages - 1}
                className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{
                  width: 'clamp(36px, 4.06vh, 40px)',
                  height: 'clamp(36px, 4.06vh, 40px)',
                  background: '#20536D',
                  border: 'none',
                  padding: 0,
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Cards Container */}
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex overflow-hidden scrollbar-hide"
            style={{
              gap: '24px',
              scrollBehavior: 'smooth',
              paddingBottom: '18px',
            }}
          >
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onApply={onApply}
                onView={onView}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

