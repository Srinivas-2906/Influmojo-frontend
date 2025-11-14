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
      <div className="stats-wrapper mx-auto w-full max-w-[1440px] px-4 md:px-[60px]">
        <div className="mx-auto grid max-w-[1128px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
          {displayStats.map((stat: StatItem, index: number) => {
            const valueColor = stat.color ?? '#FFFFFF';
            const labelColor = stat.labelColor ?? '#F37135';

            return (
              <div
                key={index}
                className="relative h-full w-full text-center"
                style={{
                  width: 'clamp(140px, 11.39vw, 164px)',
                  minHeight: 'clamp(72px, 11vh, 96px)',
                  margin: '0 auto',
                }}
              >
                <img
                  src="/assets/media/images/stat up.png"
                  alt=""
                  className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full select-none object-contain"
                  style={{ transform: 'translateY(30%)', zIndex: 0 }}
                />
                <img
                  src="/assets/media/images/stat down.png"
                  alt=""
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full select-none object-contain"
                  style={{ transform: 'translateY(-40%)', zIndex: 0 }}
                />
                <div className="relative z-10 grid h-full w-full grid-rows-[auto_auto] overflow-hidden rounded-[16px] bg-transparent py-3">
                  <div
                    className="font-roboto-serif font-semibold text-secondary"
                    style={{
                      marginTop: 'clamp(6px, 1.2vh, 10px)',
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
                      marginTop: 'clamp(-4px, -0.5vh, -1px)',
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
      <style jsx>{`
        .stats-wrapper {
          margin-top: calc(-1 * min(87px, 9.7vh));
          padding-bottom: clamp(64px, 12vh, 128px);
        }

        @media (min-width: 1440px) {
          .stats-wrapper {
            margin-top: calc(-1 * min(71px, 7.5vh));
          }
        }

        @media (min-width: 1920px) {
          .stats-wrapper {
            margin-top: calc(-1 * min(63px, 6.7vh));
          }
        }
      `}</style>
    </section>
  );
};

