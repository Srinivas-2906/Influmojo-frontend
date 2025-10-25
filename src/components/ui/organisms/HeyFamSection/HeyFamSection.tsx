'use client';

import React, { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { PlatformFilter } from '@/components/ui/molecules/PlatformFilter';
import { InfluencerCard } from '@/components/features/influencer/InfluencerCard';
import type { Platform } from '@/components/ui/molecules/PlatformFilter/PlatformFilter.types';
import { HeyFamSectionProps } from './HeyFamSection.types';

export const HeyFamSection = ({ className }: HeyFamSectionProps) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('youtube');
  const [currentPage, setCurrentPage] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const CARDS_PER_PAGE = 4;
  const CARD_GAP = 24; // Gap in pixels

  // Sample data - replace with real data later (8 cards for demo)
  const influencers = [
    {
      id: 1,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 2,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 3,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 4,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 5,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'MADEIRA',
      category: 'Travel',
      creatorName: 'Sarah Williams',
      likes: 200000,
      views: 650000,
    },
    {
      id: 6,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Dream the folklore',
      category: 'Lifestyle',
      creatorName: 'Mike Chen',
      likes: 180000,
      views: 520000,
    },
    {
      id: 7,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Tech Reviews',
      category: 'Technology',
      creatorName: 'David Kumar',
      likes: 300000,
      views: 780000,
    },
    {
      id: 8,
      mediaUrl: '/card1.gif',
      mediaType: 'gif' as const,
      title: 'Fashion Vibes',
      category: 'Fashion',
      creatorName: 'Emma Davis',
      likes: 150000,
      views: 480000,
    },
  ];

  const totalPages = Math.ceil(influencers.length / CARDS_PER_PAGE);

  const scroll = (direction: 'left' | 'right') => {
    const newPage = direction === 'left' 
      ? Math.max(0, currentPage - 1)
      : Math.min(totalPages - 1, currentPage + 1);
    
    if (newPage !== currentPage && scrollContainerRef.current) {
      setCurrentPage(newPage);
      
      // Scroll by the full container width to show next 4 cards
      const containerWidth = scrollContainerRef.current.offsetWidth;
      const scrollAmount = newPage * (containerWidth + CARD_GAP);
      
      scrollContainerRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      className={cn('w-full px-4 md:px-[74px]', className)}
      style={{
        paddingTop: 'clamp(40px, 8.66vh, 64px)',      // Top spacing to separate from Stats section
        paddingBottom: 'clamp(40px, 8.66vh, 64px)',   // Bottom spacing
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Platform wise Influencers Button - Exact Figma specs */}
        <button
          className="rounded-[100px] bg-secondary text-white font-poppins font-semibold mb-6"
          style={{
            width: '254px',
            height: '39px',
            padding: '10px 24px',
            fontSize: '14px',
            lineHeight: '19px',
          }}
        >
          Platform wise Influencers
        </button>

        {/* Heading - Exact Figma specs */}
        <h2
          className="font-poppins font-bold text-tertiary mb-8"
          style={{
            width: '640px',
            maxWidth: '100%',
            fontSize: '30px',
            lineHeight: '150%',
            letterSpacing: '0%',
          }}
        >
          Hey FAM, Ready for Your Next Obsession?{' '}
          <span className="block">Meet Our Top Influencers.</span>
        </h2>

        {/* Platform Filters */}
        <div className="mb-12">
          <PlatformFilter
            selectedPlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
          />
        </div>

        {/* Cards Container - Responsive */}
        <div className="relative w-full">
          {/* Scrollable Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-hidden scrollbar-hide pb-8"
            style={{
              gap: '24px',
              scrollBehavior: 'smooth',
            }}
          >
            {influencers.map((influencer) => (
              <div
                key={influencer.id}
                className="flex-shrink-0"
                style={{
                  width: 'calc((100% - 72px) / 4)', // (100% - 3 gaps of 24px) / 4 cards
                }}
              >
                <InfluencerCard
                  mediaUrl={influencer.mediaUrl}
                  mediaType={influencer.mediaType}
                  title={influencer.title}
                  category={influencer.category}
                  creatorName={influencer.creatorName}
                  likes={influencer.likes}
                  views={influencer.views}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => scroll('left')}
              disabled={currentPage === 0}
              className="w-12 h-12 rounded-full border-2 border-tertiary text-tertiary hover:bg-tertiary hover:text-white transition-all duration-200 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-tertiary"
              aria-label="Previous"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={currentPage >= totalPages - 1}
              className="w-12 h-12 rounded-full border-2 border-tertiary text-tertiary hover:bg-tertiary hover:text-white transition-all duration-200 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-tertiary"
              aria-label="Next"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Page Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {Array.from({ length: totalPages }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-200',
                  currentPage === index ? 'bg-secondary w-6' : 'bg-gray-300'
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

