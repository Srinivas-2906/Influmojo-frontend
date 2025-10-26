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
        paddingTop: 'clamp(20px, 4.06vh, 30px)',      // Reduced top spacing
        paddingBottom: 'clamp(40px, 8.66vh, 64px)',   // Bottom spacing
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Platform wise Influencers Button - Matching Category wise Influencers style */}
        <button
          className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{
            width: 'auto',
            height: 'clamp(34px, 5.28vh, 39px)', // 39/739 = 5.28vh
            background: '#F37135',
            borderRadius: '100px',
            padding: 'clamp(8px, 1.35vh, 10px) clamp(12px, 1.3vw, 16px)', // Same as Category button
            fontSize: 'clamp(12px, 2.17vh, 16px)', // 16/739 = 2.17vh
            lineHeight: '120%',
            marginBottom: 'clamp(12px, 2.44vh, 18px)', // Reduced spacing below button
          }}
        >
          Platform wise Influencers
        </button>

        {/* Heading - Two different fonts */}
        <div
          style={{
            maxWidth: 'clamp(500px, 44.44vw, 640px)', // 640/1440 = 44.44vw
            marginBottom: 'clamp(16px, 3.25vh, 24px)', // Reduced spacing below heading
          }}
        >
          {/* First part - Poppins Bold */}
          <h2
            className="font-poppins font-bold"
            style={{
              fontSize: 'clamp(20px, 4.06vh, 30px)', // 30/739 = 4.06vh
              lineHeight: '120%', // Same as Featured Influencers
              letterSpacing: '0%',
              color: '#20536D', // Dark teal for white background
              marginBottom: '4px', // Very small gap between lines
            }}
          >
            Hey FAM, Ready for Your Next Obsession?
          </h2>
          
          {/* Second part - Alice Regular */}
          <h3
            className="font-alice"
            style={{
              fontSize: 'clamp(18px, 3.25vh, 24px)', // 24/739 = 3.25vh
              fontWeight: 400,
              lineHeight: '120%', // Same as Featured Influencers
              letterSpacing: '0%',
              color: '#20536D', // Dark teal for white background
            }}
          >
            Meet Our Top Influencers.
          </h3>
        </div>

        {/* Platform Filters - Above cards with proper spacing */}
        <div style={{ marginBottom: 'clamp(12px, 2.44vh, 18px)' }}>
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
            className="flex overflow-hidden scrollbar-hide"
            style={{
              gap: '24px',
              scrollBehavior: 'smooth',
              paddingBottom: '18px', // Minimal bottom padding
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

          {/* Navigation Arrows - Almost touching cards */}
          <div 
            className="flex justify-center"
            style={{
              gap: '24px', // Same gap as cards
              marginTop: '2px', // Almost touching cards
            }}
          >
            <button
              onClick={() => scroll('left')}
              disabled={currentPage === 0}
              className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                width: 'clamp(28px, 4.06vh, 30px)', // Reduced from 34px
                height: 'clamp(28px, 4.06vh, 30px)',
                background: 'transparent',
              }}
            >
              <img
                src="/arrowprev.png"
                alt="Previous"
                className="w-full h-full object-cover pointer-events-none"
              />
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={currentPage >= totalPages - 1}
              className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                width: 'clamp(28px, 4.06vh, 30px)', // Reduced from 34px
                height: 'clamp(28px, 4.06vh, 30px)',
                background: 'transparent',
              }}
            >
              <img
                src="/arrownext.png"
                alt="Next"
                className="w-full h-full object-cover pointer-events-none"
              />
            </button>
          </div>

          {/* Page Indicator - Removed as requested */}
        </div>
      </div>
    </section>
  );
};

