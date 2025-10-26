'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { FeaturedInfluencerCardProps } from './FeaturedInfluencerCard.types';

const platformConfig = {
  instagram: {
    name: 'Instagram',
    icon: '/assets/icons/insta.png',
  },
  facebook: {
    name: 'Facebook',
    icon: '/assets/icons/facebook.png',
  },
  youtube: {
    name: 'YouTube',
    icon: '/assets/icons/youtube.png',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: '/assets/icons/linkedin.png',
  },
};

export const FeaturedInfluencerCard = ({
  mediaUrl,
  mediaType = 'image',
  title,
  category,
  creatorName,
  likes,
  views,
  platform,
  profileImage,
  className,
}: FeaturedInfluencerCardProps) => {
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const platformInfo = platformConfig[platform];

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        'bg-[#CFCFCF]',
        className
      )}
      style={{
        borderRadius: '10px',
        aspectRatio: '309 / 548',
        height: 'clamp(350px, 60vh, 480px)',
        maxHeight: '480px',
      }}
    >
      {/* Media Content */}
      <div className="relative w-full h-full">
        {mediaType === 'gif' ? (
          <img
            src={mediaUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={mediaUrl}
            alt={title}
            fill
            className="object-cover"
          />
        )}

        {/* Top Controls - Responsive */}
        <div
          className="absolute z-10 flex items-center rounded-[100px]"
          style={{
            top: 'clamp(8px, 1.5vh, 12px)',
            left: 'clamp(8px, 1.5vh, 12px)',
            padding: '4px',
            gap: 'clamp(4px, 0.7vh, 6px)',
            background: '#FFFFFF26',
            backdropFilter: 'blur(4px)',
          }}
        >
          {/* Play/Pause Icon */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center justify-center hover:opacity-80 transition-opacity"
            style={{
              width: 'clamp(18px, 3vh, 22px)',
              height: 'clamp(18px, 3vh, 22px)',
            }}
          >
            <img
              src="/assets/icons/play.png"
              alt={isPaused ? 'Play' : 'Pause'}
              className="w-full h-full object-contain"
            />
          </button>

          {/* Volume Icon */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center justify-center hover:opacity-80 transition-opacity"
            style={{
              width: 'clamp(18px, 3vh, 22px)',
              height: 'clamp(18px, 3vh, 22px)',
            }}
          >
            <img
              src="/assets/icons/volume.png"
              alt={isMuted ? 'Unmute' : 'Mute'}
              className="w-full h-full object-contain"
            />
          </button>
        </div>

        {/* Social Media Chip - Top Right */}
        <div
          className="absolute z-10 flex items-center rounded-[100px]"
          style={{
            top: 'clamp(10px, 1.66vh, 12.23px)', // 12.23/739 = 1.66vh
            right: 'clamp(8px, 1.5vh, 12px)', // Positioned from right
            padding: '4px 6px',
            gap: 'clamp(1px, 0.21vh, 1.54px)', // 1.54/739 = 0.21vh
            background: 'rgba(255, 255, 255, 0.15)', // #FFFFFF26
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
          }}
        >
          {/* Platform Icon */}
          <img
            src={platformInfo.icon}
            alt={platformInfo.name}
            style={{
              width: 'clamp(18px, 2.93vh, 21.64px)', // 21.64/739 = 2.93vh
              height: 'clamp(18px, 2.93vh, 21.64px)',
            }}
          />
          
          {/* Platform Name */}
          <span
            className="font-poppins text-white whitespace-nowrap"
            style={{
              fontSize: 'clamp(11px, 1.89vh, 14px)', // 14px for text
              fontWeight: 500,
              lineHeight: '100%',
            }}
          >
            {platformInfo.name}
          </span>
        </div>

        {/* Bottom Gradient Overlay - Responsive */}
        <div
          className="absolute left-0 right-0 bottom-0 z-10"
          style={{
            height: 'clamp(120px, 30%, 164px)',
            background: 'linear-gradient(182.23deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.3) 30%, #000000 70%, #000000 100%)',
          }}
        />

        {/* Bottom Info Section - Responsive */}
        <div className="absolute left-0 right-0 z-20" style={{ bottom: 'clamp(12px, 2.5vh, 20px)' }}>
          <div className="px-3 relative" style={{ padding: 'clamp(8px, 1.5vh, 16px)' }}>
            {/* Left Side: Circle + Title + Tag + Author */}
            <div className="flex flex-col" style={{ gap: 'clamp(2px, 0.5vh, 4px)' }}>
              {/* Row 1: Circle + Title + Tag (horizontal) */}
              <div className="flex items-center" style={{ gap: 'clamp(8px, 1.4vh, 12px)' }}>
                {/* Profile Circle */}
                <div
                  className="rounded-full overflow-hidden bg-white flex-shrink-0"
                  style={{
                    width: 'clamp(24px, 4vh, 32px)',
                    height: 'clamp(24px, 4vh, 32px)',
                  }}
                >
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt={creatorName}
                      width={32}
                      height={32}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full bg-white" />
                  )}
                </div>

                {/* Title */}
                <span 
                  className="font-poppins font-semibold text-white"
                  style={{ 
                    fontSize: 'clamp(11px, 1.8vh, 13px)',
                    lineHeight: '100%',
                  }}
                >
                  {title}
                </span>

                {/* Category Tag - Glassmorphism */}
                <div 
                  className="rounded-full flex items-center justify-center"
                  style={{
                    minHeight: 'clamp(17px, 2.57vh, 19px)',
                    padding: '2px 6px',
                    background: 'rgba(255, 255, 255, 0.25)',
                    border: '0.5px solid rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(50px)',
                    WebkitBackdropFilter: 'blur(50px)',
                  }}
                >
                  <span 
                    className="font-poppins text-white text-center whitespace-nowrap"
                    style={{ 
                      fontWeight: 500,
                      fontSize: 'clamp(9px, 1.35vh, 10px)',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                    }}
                  >
                    {category}
                  </span>
                </div>
              </div>

              {/* Row 2: Creator Name */}
              <p 
                className="font-poppins font-medium text-white/80"
                style={{ 
                  fontSize: 'clamp(9px, 1.5vh, 11px)',
                  lineHeight: '100%',
                }}
              >
                by {creatorName}
              </p>
            </div>

            {/* Right Side: Metrics (Absolutely positioned) */}
            <div 
              className="absolute flex flex-col items-center"
              style={{
                bottom: 'clamp(10px, 1.5vh, 12px)',
                right: 'clamp(12px, 2vh, 16px)',
                gap: 'clamp(10px, 2vh, 14px)',
              }}
            >
              {/* Likes */}
              <div className="flex flex-col items-center" style={{ gap: 'clamp(2px, 0.5vh, 4px)' }}>
                <img 
                  src="/assets/icons/favorite.png" 
                  alt="Likes"
                  style={{ 
                    width: 'clamp(18px, 3vh, 24px)',
                    height: 'clamp(18px, 3vh, 24px)',
                  }}
                />
                <span 
                  className="text-white font-poppins font-semibold"
                  style={{ 
                    fontSize: 'clamp(10px, 1.6vh, 12px)',
                    lineHeight: '100%',
                  }}
                >
                  {formatCount(likes)}
                </span>
              </div>

              {/* Views */}
              <div className="flex flex-col items-center" style={{ gap: 'clamp(2px, 0.5vh, 4px)' }}>
                <img 
                  src="/assets/icons/eye.png" 
                  alt="Views"
                  style={{ 
                    width: 'clamp(18px, 3vh, 24px)',
                    height: 'clamp(18px, 3vh, 24px)',
                  }}
                />
                <span 
                  className="text-white font-poppins font-semibold"
                  style={{ 
                    fontSize: 'clamp(10px, 1.6vh, 12px)',
                    lineHeight: '100%',
                  }}
                >
                  {formatCount(views)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

