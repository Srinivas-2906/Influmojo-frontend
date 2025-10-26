'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { StatsSectionProps, StatItem } from './StatsSection.types';

export const StatsSection = ({ stats, className }: StatsSectionProps) => {
  // Default stats if none provided
  const defaultStats: StatItem[] = [
    { value: '10k+', label: 'Influencers', color: '#11714F' },      // Green
    { value: '15K+', label: 'Campaigns', color: '#FFD365' },        // Orange
    { value: '35+ Cr', label: 'Earnings', color: '#AAD6F3' },       // Light blue
    { value: '200+', label: 'Million Reach', color: '#20536D' },    // Dark blue/teal
  ];

  const displayStats = stats || defaultStats;

  return (
    <section
      className={cn(
        'w-full flex items-center justify-center bg-white',
        className
      )}
      style={{
        paddingTop: 'clamp(20px, 8.66vh, 40px)',      // Top spacing to separate from CTA section
        paddingBottom: 'clamp(20px, 8.66vh, 40px)',   // Bottom spacing to separate from next section
        paddingLeft: 'clamp(20px, 4vw, 40px)',        // Minimal horizontal padding
        paddingRight: 'clamp(20px, 4vw, 40px)',       // Minimal horizontal padding
      }}
    >
      <div className="max-w-[1440px] mx-auto w-full px-4">
        {/* Stats Container - Stretched to fill width with equal gaps */}
        <div
          className="flex items-center justify-between w-full"
          style={{
            maxWidth: '90%',  // Stretch to 95% of container width
            gap: 'clamp(20px, 4vw, 80px)',  // Equal gaps between stats that scale with screen
          }}
        >
        {displayStats.map((stat: StatItem, index: number) => {
          // All stats are Bold (700)
          const fontWeightClass = 'font-bold';
          
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center"
              style={{
                flex: '1 1 0',  // Equal width distribution
                minWidth: '0',   // Prevent overflow
              }}
            >
              {/* Value (e.g., "10k+") - Larger, different color per stat */}
              <div
                className={`font-poppins ${fontWeightClass} text-center`}
                style={{
                  fontSize: 'clamp(30px, 6.77vh, 50px)',  // 50/739 = 6.77vh
                  lineHeight: '120%',
                  letterSpacing: '0%',
                  color: stat.color,  // Different color per stat
                }}
              >
                {stat.value.includes('+') ? (
                  <>
                    {stat.value.split('+')[0]}
                    <span style={{ fontWeight: 900 }}>+</span>
                  </>
                ) : (
                  stat.value
                )}
              </div>
              
              {/* Label (e.g., "Influencers") - Smaller, all orange */}
              <div
                className={`font-poppins ${fontWeightClass} text-center`}
                style={{
                  fontSize: 'clamp(15px, 4.06vh, 30px)',  // 15-20px smaller (30px instead of 50px)
                  lineHeight: '120%',
                  letterSpacing: '0%',
                  color: '#F37135',  // All labels are orange
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
};

