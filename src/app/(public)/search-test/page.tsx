'use client';

import React from 'react';
import { SearchBar } from '@/components/ui/molecules/SearchBar';

/**
 * Test page for SearchBar component
 * Isolated environment to verify input functionality
 */
export default function SearchTestPage() {
  const handleSearch = (value: string) => {
    alert(`Search submitted: ${value}`);
    console.log('Search value:', value);
  };

  const handleFilter = () => {
    alert('Filter clicked!');
    console.log('Filter clicked');
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-white text-3xl font-bold mb-8">Search Bar Test</h1>
      
      <div className="mb-8">
        <SearchBar 
          onSearch={handleSearch} 
          onFilter={handleFilter}
        />
      </div>

      <div className="text-white text-sm space-y-2 max-w-md">
        <p>✅ Try typing in the search box</p>
        <p>✅ Press Enter or click search icon</p>
        <p>✅ Click the orange settings button</p>
        <p>✅ Check browser console (F12) for logs</p>
      </div>

      <div className="mt-8 p-4 bg-white/10 rounded-xl text-white text-xs">
        <p><strong>Expected behavior:</strong></p>
        <ul className="list-disc ml-5 mt-2 space-y-1">
          <li>Input should accept text</li>
          <li>White text should appear as you type</li>
          <li>White cursor should be visible</li>
          <li>Enter key should show alert</li>
          <li>Search icon click should show alert</li>
          <li>Settings button should show alert</li>
        </ul>
      </div>
    </div>
  );
}

