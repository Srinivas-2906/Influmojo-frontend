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

  // Sample categories - using the same image for all as requested
  const categories: Category[] = [
    { id: '1', name: 'Fashion', imageUrl: '/cardfashion.jpg' },
    { id: '2', name: 'Trainer', imageUrl: '/cardfashion.jpg' },
    { id: '3', name: 'Yoga', imageUrl: '/cardfashion.jpg' },
    { id: '4', name: 'Business', imageUrl: '/cardfashion.jpg' },
    { id: '5', name: 'Beauty', imageUrl: '/cardfashion.jpg' },
    { id: '6', name: 'Gaming', imageUrl: '/cardfashion.jpg' },
    { id: '7', name: 'Tech', imageUrl: '/cardfashion.jpg' },
    { id: '8', name: 'Food', imageUrl: '/cardfashion.jpg' },
  ];

  const cardsPerPage = 6;
  const totalPages = Math.ceil(categories.length / cardsPerPage);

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

    const scrollAmount = container.offsetWidth;
    container.scrollTo({
      left: newPage * scrollAmount,
      behavior: 'smooth',
    });

    setCurrentPage(newPage);
  };

  return (
    <section
      className={`relative ${className}`}
      style={{
        width: 'clamp(95%, 89.65vw, 1291px)', // 1291/1440 = 89.65vw
        height: 'auto',
        minHeight: 'clamp(350px, 62.25vh, 460px)', // 460/739 = 62.25vh
        margin: '0 auto', // Centered, no vertical margin (parent wrapper handles spacing)
        border: '1px solid #E5E7EB', // Light gray border for white background
        borderRadius: 'clamp(12px, 2.17vh, 16px)',
        padding: 'clamp(24px, 4.06vh, 30px) clamp(20px, 2.78vw, 40px)',
        background: '#FFFFFF', // White background
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)', // Subtle shadow
      }}
    >
      {/* Headline and Tagline */}
      <div className="text-center mb-8">
        <h2
          className="font-bold mb-4"
          style={{
            fontFamily: 'Roboto Serif, serif',
            fontSize: 'clamp(20px, 4.06vh, 30px)', // 30/739 = 4.06vh
            lineHeight: '50%',
            color: '#20536D',
            letterSpacing: '0%',
          }}
        >
          Search. Connect. Collaborate
        </h2>
        <p
          className="text-center mx-auto"
          style={{
            fontSize: 'clamp(14px, 2.71vh, 20px)', // Increased font size
            lineHeight: '150%',
            color: '#6B7280',
            maxWidth: 'clamp(320px, 50vw, 720px)', // Wider to allow natural break after "smart"
          }}
        >
          Find influencers and brands that share your vibe, powered by smart <br />
          filters, verified data, and a touch of Mojo.
        </p>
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
              src="/search-status 1.png"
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
            src="/settings.png"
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

          {/* Arrow Buttons - Full image style like filter button */}
          <div className="flex" style={{ gap: 'clamp(8px, 1.11vw, 12px)' }}>
            <button
              onClick={() => scrollToPage('left')}
              disabled={currentPage === 0}
              className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                width: 'clamp(30px, 4.60vh, 34px)',
                height: 'clamp(30px, 4.60vh, 34px)',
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
              onClick={() => scrollToPage('right')}
              disabled={currentPage === totalPages - 1}
              className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                width: 'clamp(30px, 4.60vh, 34px)',
                height: 'clamp(30px, 4.60vh, 34px)',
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
        </div>
      </div>

      {/* Category Cards - Horizontal Scroll (6 cards at a time) */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-hidden scrollbar-hide"
        style={{
          gap: 'clamp(12px, 1.67vw, 24px)',
        }}
      >
        {categories.map((category) => (
          <div
            key={category.id}
            style={{
              width: 'calc((100% - 120px) / 6)', // 6 cards with gaps: (100% - 5 gaps × 24px) / 6
              flexShrink: 0,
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
    </section>
  );
};

