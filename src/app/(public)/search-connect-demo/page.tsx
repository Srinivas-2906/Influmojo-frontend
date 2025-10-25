'use client';

import React from 'react';
import { SearchConnectSection } from '@/components/ui/organisms/SearchConnectSection';

export default function SearchConnectDemoPage() {
  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleFilterClick = () => {
    console.log('Filter button clicked');
  };

  const handleCategoryClick = (category: string) => {
    console.log('Category clicked:', category);
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-white"
      style={{
        padding: 'clamp(20px, 4vh, 40px)',
      }}
    >
      <SearchConnectSection
        onSearch={handleSearch}
        onFilterClick={handleFilterClick}
        onCategoryClick={handleCategoryClick}
      />
    </main>
  );
}

