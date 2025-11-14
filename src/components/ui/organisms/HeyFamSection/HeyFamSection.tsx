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

  // Sample data - alternating GIFs
  const influencers = [
    {
      id: 1,
      mediaUrl: '/assets/gifs/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 2,
      mediaUrl: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 3,
      mediaUrl: '/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 4,
      mediaUrl: '/assets/gifs/card1.gif',
      mediaType: 'gif' as const,
      title: 'Hey Whats UP',
      category: 'Education',
      creatorName: 'Alex Johnson',
      likes: 125000,
      views: 450000,
    },
    {
      id: 5,
      mediaUrl: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
      mediaType: 'gif' as const,
      title: 'MADEIRA',
      category: 'Travel',
      creatorName: 'Sarah Williams',
      likes: 200000,
      views: 650000,
    },
    {
      id: 6,
      mediaUrl: '/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif',
      mediaType: 'gif' as const,
      title: 'Dream the folklore',
      category: 'Lifestyle',
      creatorName: 'Mike Chen',
      likes: 180000,
      views: 520000,
    },
    {
      id: 7,
      mediaUrl: '/assets/gifs/card1.gif',
      mediaType: 'gif' as const,
      title: 'Tech Reviews',
      category: 'Technology',
      creatorName: 'David Kumar',
      likes: 300000,
      views: 780000,
    },
    {
      id: 8,
      mediaUrl: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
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
      className={cn('w-full px-4 md:px-[60px] 2xl:px-[80px]', className)}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',      // Reduced top spacing
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',   // Bottom spacing
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        {/* Influencers by Platform Button */}
        <button
          className="font-roboto font-semibold text-white transition-all duration-200 hover:opacity-90"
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
          Influencers by Platform
        </button>

        {/* Heading - Two different fonts on a single line */}
        <div
          style={{
            maxWidth: 'clamp(500px, 44.44vw, 640px)', // 640/1440 = 44.44vw
            marginBottom: 'clamp(16px, 3.25vh, 24px)', // Reduced spacing below heading
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: 'clamp(6px, 1vw, 12px)',
          }}
        >
          {/* First part - Roboto Serif */}
          <h2
            className="font-roboto-serif font-bold"
            style={{
              fontSize: 'clamp(20px, 4.06vh, 30px)', // 30/739 = 4.06vh
              lineHeight: '120%', // Same as Featured Influencers
              letterSpacing: '0%',
              color: '#20536D', // Dark teal for white background
              marginBottom: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Find Influencers From Any Platform Instantly.
          </h2>
          
          {/* Second part - Roboto */}
          <h3
            className="font-roboto"
            style={{
              fontSize: 'clamp(16px, 2.9vh, 22px)', // Reduced
              fontWeight: 400,
              lineHeight: '120%', // Same as Featured Influencers
              letterSpacing: '0%',
              color: '#20536D', // Dark teal for white background
              marginBottom: 0,
              whiteSpace: 'nowrap',
            }}
          >
            From Instagram to YouTube to LinkedIn, discover influencers who match your brand’s voice.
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
                  className="w-full"
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows - Almost touching cards */}
          <div 
            className="flex justify-center"
            style={{
              gap: '24px', // Same gap as cards
              marginTop: '0px', // Closer to cards
            }}
          >
            <button
              onClick={() => scroll('left')}
              className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
              style={{
                width: 'clamp(32px, 5.41vh, 40px)',
                height: 'clamp(32px, 5.41vh, 40px)',
                background: '#20536D',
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
              className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
              style={{
                width: 'clamp(32px, 5.41vh, 40px)',
                height: 'clamp(32px, 5.41vh, 40px)',
                background: '#20536D',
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

          {/* Page Indicator - Removed as requested */}
        </div>
      </div>
    </section>
  );
};

