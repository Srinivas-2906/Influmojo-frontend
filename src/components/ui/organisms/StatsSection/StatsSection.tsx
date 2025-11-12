'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { StatsSectionProps, StatItem } from './StatsSection.types';

export const StatsSection = ({ stats, className }: StatsSectionProps) => {
  const defaultStats: StatItem[] = [
    { value: '10k+', label: 'Influencers' },
    { value: '15k+', label: 'Campaigns' },
    { value: '35Cr+', label: 'Earnings' },
    { value: '200M+', label: 'Reach' },
  ];

  const displayStats = stats ?? defaultStats;

  return (
    <section className={cn('w-full', className)}>
      <div
        className="mx-auto w-full max-w-[1440px] px-2 sm:px-4 lg:px-6"
        style={{
          marginTop: 'calc(-1 * min(84px, 9.5vh))',
          paddingBottom: 'clamp(64px, 12vh, 128px)',
        }}
      >
        <div className="mx-auto grid max-w-[1128px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
          {displayStats.map((stat: StatItem, index: number) => {
            const valueColor = stat.color ?? '#FFFFFF';
            const labelColor = stat.labelColor ?? '#F37135';

            return (
              <div
                key={index}
                className="grid h-full w-full max-w-[164px] grid-rows-[auto_auto] overflow-hidden rounded-[16px] border border-secondary/70 text-center shadow-[0px_12px_24px_rgba(243,113,53,0.15)]"
                style={{
                  minHeight: 'clamp(72px, 11vh, 96px)',
                  margin: '0 auto',
                }}
              >
                <div className="flex flex-col items-center justify-center py-3">
                  <div
                    className="font-roboto-serif font-semibold text-secondary"
                    style={{
                      fontSize: 'clamp(24px, 4vw, 40px)',
                      lineHeight: '120%',
                      letterSpacing: '0%',
                      color: valueColor ?? '#E23F14',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="font-roboto font-medium"
                    style={{
                      marginTop: 'clamp(0px, 0.2vh, 2px)',
                      fontSize: 'clamp(20px, 2.8vw, 28px)',
                      lineHeight: '120%',
                      letterSpacing: '0%',
                      color: labelColor,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

