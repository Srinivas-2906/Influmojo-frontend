'use client';

import React, { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { FeaturedInfluencerCard } from '@/components/features/influencer/FeaturedInfluencerCard';
import { FeaturedInfluencersSectionProps } from './FeaturedInfluencersSection.types';

export const FeaturedInfluencersSection = ({ 
  onViewAll,
  className 
}: FeaturedInfluencersSectionProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const CARDS_PER_PAGE = 4;

  // Sample data - alternating GIFs with platform for social chips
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
      platform: 'instagram' as const,
    },
    {
      id: 2,
      mediaUrl: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
      mediaType: 'gif' as const,
      title: 'MADEIRA',
      category: 'Travel',
      creatorName: 'Sarah Williams',
      likes: 200000,
      views: 650000,
      platform: 'facebook' as const,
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
      platform: 'youtube' as const,
    },
    {
      id: 4,
      mediaUrl: '/assets/gifs/card1.gif',
      mediaType: 'gif' as const,
      title: 'Dream the folklore',
      category: 'Lifestyle',
      creatorName: 'Mike Chen',
      likes: 180000,
      views: 520000,
      platform: 'linkedin' as const,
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
      platform: 'instagram' as const,
    },
    {
      id: 6,
      mediaUrl: '/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif',
      mediaType: 'gif' as const,
      title: 'Tech Talk',
      category: 'Technology',
      creatorName: 'Emma Davis',
      likes: 150000,
      views: 480000,
      platform: 'facebook' as const,
    },
  ];

  const totalPages = Math.ceil(influencers.length / CARDS_PER_PAGE);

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
      className={cn('w-full px-4 md:px-[74px]', className)}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Featured Influencers Button - Same style as Platform wise Influencers */}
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
          Featured Influencers
        </button>

        {/* Flex Container - Heading (Left) and Controls (Right) - Independent */}
        <div 
          className="flex items-start justify-between"
          style={{
            marginBottom: 'clamp(12px, 2.44vh, 18px)', // Spacing to cards
          }}
        >
          {/* Left - Heading - Two different fonts */}
          <div
            style={{
              maxWidth: 'clamp(500px, 44.44vw, 640px)',
            }}
          >
            {/* First part - Poppins Bold */}
            <h2
              className="font-poppins font-bold"
              style={{
                fontSize: 'clamp(20px, 4.06vh, 30px)',
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
                marginBottom: '4px', // Very small gap between lines
              }}
            >
              Stop Scrolling, Start Stanning.
            </h2>
            
            {/* Second part - Alice Regular */}
            <h3
              className="font-alice"
              style={{
                fontSize: 'clamp(18px, 3.25vh, 24px)',
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
              }}
            >
              Meet the Influencers That Are Lowkey Everything.
            </h3>
          </div>

          {/* Right - View All and Arrows */}
          <div 
            className="flex items-center flex-shrink-0"
            style={{
              alignSelf: 'flex-end', // Move down to bottom of flex container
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
                className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{
                  width: 'clamp(32px, 5.41vh, 40px)', // Increased size
                  height: 'clamp(32px, 5.41vh, 40px)',
                  background: 'transparent',
                }}
              >
                <img
                  src="/assets/icons/arrowprev.png"
                  alt="Previous"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </button>

              <button
                onClick={() => scroll('right')}
                disabled={currentPage >= totalPages - 1}
                className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{
                  width: 'clamp(32px, 5.41vh, 40px)', // Increased size
                  height: 'clamp(32px, 5.41vh, 40px)',
                  background: 'transparent',
                }}
              >
                <img
                  src="/assets/icons/arrownext.png"
                  alt="Next"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Cards Container - Same as HeyFamSection */}
        <div className="relative w-full">
          {/* Scrollable Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-hidden scrollbar-hide"
            style={{
              gap: '24px',
              scrollBehavior: 'smooth',
              paddingBottom: '18px',
            }}
          >
            {influencers.map((influencer) => (
              <div
                key={influencer.id}
                className="flex-shrink-0"
                style={{
                  width: 'calc((100% - 72px) / 4)', // 4 cards with gaps
                }}
              >
                <FeaturedInfluencerCard
                  mediaUrl={influencer.mediaUrl}
                  mediaType={influencer.mediaType}
                  title={influencer.title}
                  category={influencer.category}
                  creatorName={influencer.creatorName}
                  likes={influencer.likes}
                  views={influencer.views}
                  platform={influencer.platform}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

