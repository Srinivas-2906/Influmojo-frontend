'use client';

import React, { useState, useRef } from 'react';
import { CategoryCard } from '@/components/features/category/CategoryCard';
import { SearchConnectSectionProps, Category } from './SearchConnectSection.types';

export const SearchConnectSection = ({
  onSearch,
  onFilterClick,
  onCategoryClick,
  className = '',
}: SearchConnectSectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  // Categories with respective images
  const categories: Category[] = [
    { id: '1', name: 'Fashion', imageUrl: '/assets/media/images/fashion.jpg' },
    { id: '2', name: 'Trainer', imageUrl: '/assets/media/images/trainer.jpg' },
    { id: '3', name: 'Yoga', imageUrl: '/assets/media/images/yoga.jpg' },
    { id: '4', name: 'Business', imageUrl: '/assets/media/images/business.jpg' },
    { id: '5', name: 'Beauty', imageUrl: '/assets/media/images/beauty.jpg' },
    { id: '6', name: 'Gaming', imageUrl: '/assets/media/images/gaming.jpg' },
    { id: '7', name: 'Tech', imageUrl: '/assets/media/images/tech.jpg' },
    { id: '8', name: 'Food', imageUrl: '/assets/media/images/food.jpg' },
    { id: '9', name: 'Fitness', imageUrl: '/assets/media/images/sports and fitness.jpg' },
    { id: '10', name: 'Travel', imageUrl: '/assets/media/images/travel.jpg' },
    { id: '11', name: 'Music', imageUrl: '/assets/media/images/entertainment.jpg' },
    { id: '12', name: 'Art', imageUrl: '/assets/media/images/photography.jpg' },
  ];

  const CARDS_PER_PAGE = 6;
  const totalPages = Math.ceil(categories.length / CARDS_PER_PAGE);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const scrollToPage = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const newPage = direction === 'left' 
      ? Math.max(0, currentPage - 1)
      : Math.min(totalPages - 1, currentPage + 1);

    setCurrentPage(newPage);

    // Calculate scroll amount for exactly 6 cards (one full container width)
    const scrollAmount = newPage * container.offsetWidth;
    
    container.scrollTo({
      left: scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      className={`relative w-full px-4 md:px-[60px] 2xl:px-[80px] ${className}`}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: 'min(1920px, 100vw)',
          minHeight: 'clamp(350px, 62.25vh, 460px)', // 460/739 = 62.25vh
        }}
      >
      {/* Headline and Tagline */}
      <div className="text-center mb-8 px-4">
        <h2
          className="font-roboto-serif font-semibold"
          style={{
            fontSize: 'clamp(20px, 3.6vh, 26px)',
            lineHeight: '120%',
            letterSpacing: '0%',
            color: '#20536D',
            marginBottom: 'clamp(8px, 1vh, 12px)',
            maxWidth: '100%',
            fontWeight: 700,
            marginInline: 'auto',
            whiteSpace: 'nowrap',
          }}
        >
          Find Your Perfect Influencers Instantly.
        </h2>
        <h3
          className="font-roboto mx-auto text-center"
          style={{
            fontSize: 'clamp(16px, 2.4vh, 20px)',
            lineHeight: '100%',
            fontWeight: 400,
            letterSpacing: '0%',
            color: '#20536D',
            maxWidth: '100%',
            whiteSpace: 'nowrap',
          }}
        >
          Search verified influencers by niche, industry, gender, age, and budget in seconds.
        </h3>
      </div>

      {/* Search and Filter */}
      <form
        onSubmit={handleSearch}
        className="flex items-center justify-center mb-12"
        style={{
          marginTop: 'clamp(20px, 4.06vh, 30px)',
          marginBottom: 'clamp(30px, 6.09vh, 45px)',
          gap: 'clamp(6px, 0.69vw, 10px)', // Reduced gap between search and filter
        }}
      >
        {/* Search Box - Using search-bar 2.png as icon inside */}
        <div
          className="relative flex items-center"
          style={{
            width: 'clamp(280px, 27.08vw, 390px)', // Reduced from 424px to 390px
            height: 'clamp(44px, 6.63vh, 49px)', // Reduced from 54px to 49px
            background: 'rgba(239, 239, 239, 0.7)', // Semi-transparent for glassmorphism
            border: '1px solid rgba(255, 255, 255, 0.8)',
            borderRadius: 'clamp(20px, 5.42vh, 40px)', // 40/739 = 5.42vh
            padding: '0 clamp(16px, 2.22vw, 32px)',
            backdropFilter: 'blur(50px)',
            WebkitBackdropFilter: 'blur(50px)',
          }}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search influencers, categories, or regions..."
            className="w-full bg-transparent border-none outline-none font-poppins"
            style={{
              fontSize: 'clamp(12px, 2.03vh, 15px)',
              color: '#1A1D1F',
              paddingRight: 'clamp(30px, 4.06vw, 40px)', // Space for icon on right
            }}
          />
          
          {/* Search Icon - Inside search bar on right side */}
          <button
            type="submit"
            className="absolute flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
            style={{
              right: 'clamp(12px, 1.89vh, 14px)',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 'clamp(18px, 3.25vh, 24px)',
              height: 'clamp(18px, 3.25vh, 24px)',
            }}
          >
            <img
              src="/assets/icons/search-status 1.png"
              alt="Search"
              className="w-full h-full object-contain"
            />
          </button>
        </div>

        {/* Filter Button - Same style as Hero section (transparent with image) */}
        <button
          type="button"
          onClick={onFilterClick}
          className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
          style={{
            width: 'clamp(44px, 6.63vh, 49px)', // Reduced to match search bar height
            height: 'clamp(44px, 6.63vh, 49px)',
            background: 'transparent',
          }}
        >
          <img
            src="/assets/icons/settings.png"
            alt="Filter Settings"
            className="w-full h-full object-cover pointer-events-none"
          />
        </button>
      </form>

      {/* Category Section Header */}
      <div
        className="flex items-center justify-between mb-6"
        style={{
          marginBottom: 'clamp(16px, 3.25vh, 24px)',
        }}
      >
        {/* Category wise Influencers Button */}
        <button
          className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{
            width: 'auto',
            height: 'clamp(34px, 5.28vh, 39px)', // 39/739 = 5.28vh
            background: '#F37135',
            borderRadius: '100px',
            padding: 'clamp(8px, 1.35vh, 10px) clamp(12px, 1.3vw, 16px)', // Very minimal horizontal padding
            fontSize: 'clamp(12px, 2.17vh, 16px)', // 16/739 = 2.17vh
            lineHeight: '120%',
          }}
        >
          Category wise Influencers
        </button>

        {/* View All and Arrows */}
        <div className="flex items-center gap-4">
          {/* View All Button */}
          <button
            className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
            style={{
              width: 'auto',
              minWidth: 'clamp(80px, 6.67vw, 96px)', // 96/1440 = 6.67vw
              height: 'clamp(30px, 4.60vh, 34px)', // 34/739 = 4.60vh
              background: '#F37135',
              borderRadius: '100px',
              padding: 'clamp(8px, 1.35vh, 10px) clamp(18px, 1.67vw, 24px)',
              fontSize: 'clamp(10px, 1.62vh, 12px)', // 12/739 = 1.62vh
              lineHeight: '120%',
            }}
          >
            View All
          </button>

          {/* Arrow Buttons */}
          <div className="flex" style={{ gap: 'clamp(8px, 1.11vw, 12px)' }}>
            <button
              onClick={() => scrollToPage('left')}
              className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
              style={{
                width: 'clamp(30px, 4.60vh, 34px)',
                height: 'clamp(30px, 4.60vh, 34px)',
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
              onClick={() => scrollToPage('right')}
              className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer"
              style={{
                width: 'clamp(30px, 4.60vh, 34px)',
                height: 'clamp(30px, 4.60vh, 34px)',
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

      {/* Category Cards - 6 cards per page */}
      <div
        ref={scrollContainerRef}
        className="flex overflow-hidden scrollbar-hide"
        style={{
          gap: 'clamp(12px, 1.67vw, 24px)',
          scrollBehavior: 'smooth',
        }}
      >
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex-shrink-0"
            style={{
              width: `calc((100% - ${(CARDS_PER_PAGE - 1) * 24}px) / ${CARDS_PER_PAGE})`,
            }}
          >
            <CategoryCard
              categoryName={category.name}
              imageUrl={category.imageUrl}
              onClick={() => onCategoryClick?.(category.name)}
            />
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

