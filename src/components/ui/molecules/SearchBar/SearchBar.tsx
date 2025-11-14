'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { SearchBarProps } from './SearchBar.types';

export const SearchBar = ({ 
  placeholder = "Search creators, categories, or regions…",
  onSearch,
  onFilter,
  className 
}: SearchBarProps) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🔍 Search submitted:', searchValue);
    onSearch?.(searchValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log('📝 Input changed:', value);
    setSearchValue(value);
  };

  const handleFilterClick = () => {
    console.log('⚙️ Filter clicked!');
    onFilter?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('flex items-center pointer-events-auto', className)}
      style={{
        gap: 'clamp(8px, 1.22vw, 12px)',  // Gap between search and settings
      }}
    >
      {/* Search Input Container - Frame 50585 */}
      <div
        className="relative flex items-center rounded-[40px] border border-white overflow-hidden pointer-events-auto"
        style={{
          width: 'clamp(300px, 29.44vw, 424px)',   // 424/1440 = 29.44vw
          height: 'clamp(48px, 7.31vh, 54px)',     // 54/739 = 7.31vh
          background: '#FFFFFF17',
          backdropFilter: 'blur(50px)',
          WebkitBackdropFilter: 'blur(50px)',
        }}
      >
        <style dangerouslySetInnerHTML={{ __html: `
          #search-input::placeholder {
            color: rgba(255, 255, 255, 0.8) !important;
            opacity: 1;
          }
          #search-input::-webkit-input-placeholder {
            color: rgba(255, 255, 255, 0.8) !important;
            opacity: 1;
          }
          #search-input::-moz-placeholder {
            color: rgba(255, 255, 255, 0.8) !important;
            opacity: 1;
          }
          #search-input:-ms-input-placeholder {
            color: rgba(255, 255, 255, 0.8) !important;
            opacity: 1;
          }
        ` }} />
        {/* Input Field - Actual functional input */}
        <input
          id="search-input"
          type="text"
          value={searchValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full h-full bg-transparent outline-none border-none font-poppins"
          style={{
            fontSize: 'clamp(12px, 1.9vw, 14px)',
            lineHeight: '100%',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.8)',
            caretColor: 'rgba(255, 255, 255, 0.8)',
            paddingLeft: 'clamp(16px, 2.43vh, 18px)',
            paddingRight: 'clamp(40px, 5.41vh, 50px)',
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
          }}
        />

        {/* Search Icon Button - Absolutely positioned */}
        <button
          type="submit"
          className="absolute flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
          style={{
            right: 'clamp(12px, 1.89vh, 14px)',
            top: '50%',
            transform: 'translateY(-50%)',
            width: 'clamp(22px, 3.52vh, 26px)',
            height: 'clamp(22px, 3.52vh, 26px)',
          }}
        >
          <img 
            src="/assets/icons/search.png" 
            alt="Search"
            className="w-full h-full object-contain"
          />
        </button>
      </div>

      {/* Settings/Filter Button - Uses settings.png as button */}
      <button
        type="button"
        onClick={handleFilterClick}
        className="rounded-[100px] overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200 border-0 p-0 cursor-pointer pointer-events-auto"
        style={{
          width: 'clamp(48px, 7.31vh, 54px)',     // 54/739 = 7.31vh
          height: 'clamp(48px, 7.31vh, 54px)',    // 54/739 = 7.31vh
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
  );
};

