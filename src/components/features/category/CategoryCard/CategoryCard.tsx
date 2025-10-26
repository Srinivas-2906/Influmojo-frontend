'use client';

import React from 'react';
import { CategoryCardProps } from './CategoryCard.types';

export const CategoryCard = ({
  categoryName,
  imageUrl,
  onClick,
  className = '',
}: CategoryCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden cursor-pointer group flex-shrink-0 ${className}`}
      style={{
        width: 'clamp(150px, 13.82vw, 199px)', // 199/1440 = 13.82vw
        height: 'clamp(100px, 20.30vh, 150px)', // 150/739 = 20.30vh
        borderRadius: 'clamp(10px, 1.90vh, 14px)', // 14/739 = 1.90vh
        background: '#F8F4E8',
      }}
    >
      {/* Category Image */}
      <img
        src={imageUrl}
        alt={categoryName}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />

      {/* Dark gradient overlay at bottom for text readability */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '40%',
          background: 'linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)',
        }}
      />

      {/* Category Name - White text on dark gradient */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          bottom: 'clamp(12px, 2.44vh, 18px)',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <span
          className="font-poppins font-semibold text-center whitespace-nowrap"
          style={{
            fontSize: 'clamp(14px, 2.71vh, 20px)', // 20/739 = 2.71vh
            lineHeight: '100%',
            color: '#FFFFFF',
          }}
        >
          {categoryName}
        </span>
      </div>
    </div>
  );
};

