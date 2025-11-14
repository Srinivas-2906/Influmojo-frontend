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

  // Sample data - with platform for social chips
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
      mediaUrl: '/assets/gifs/card1.gif',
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
      mediaUrl: '/assets/gifs/card1.gif',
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
      mediaUrl: '/assets/gifs/card1.gif',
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
      mediaUrl: '/assets/gifs/card1.gif',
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
      className={cn('w-full px-4 md:px-[60px] 2xl:px-[80px]', className)}
      style={{
        paddingTop: 'clamp(20px, 4.06vh, 30px)',
        paddingBottom: 'clamp(40px, 8.66vh, 64px)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        {/* Featured Influencers Button - Same style as Platform wise Influencers */}
        <button
          className="font-roboto font-semibold text-white transition-all duration-200 hover:opacity-90"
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
          {/* Left - Heading - Two different fonts on a single line */}
          <div
            style={{
              maxWidth: 'clamp(500px, 44.44vw, 640px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              gap: 'clamp(6px, 1vw, 12px)',
            }}
          >
            <h2
              className="font-roboto-serif text-tertiary"
              style={{
                fontSize: 'clamp(24px, 4.4vh, 34px)',
                lineHeight: '110%',
                letterSpacing: '-0.5px',
                color: '#20536D',
                marginBottom: 0,
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              Find Top Influencers in India.
            </h2>

            <p
              className="font-roboto text-tertiary"
              style={{
                fontSize: 'clamp(19px, 2.5vh, 22px)',
                fontWeight: 500,
                lineHeight: '150%',
                color: '#20536D',
                marginBottom: 0,
                whiteSpace: 'nowrap',
              }}
            >
              Explore trending and verified influencers ready to collaborate and deliver real impact.
            </p>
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
                className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
                style={{
                  width: 'clamp(28px, 4.06vh, 30px)',
                  height: 'clamp(28px, 4.06vh, 30px)',
                  background: '#20536D',
                }}
              >
                <svg
                  width="16"
                  height="16"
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
                  width: 'clamp(28px, 4.06vh, 30px)',
                  height: 'clamp(28px, 4.06vh, 30px)',
                  background: '#20536D',
                }}
              >
                <svg
                  width="16"
                  height="16"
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

