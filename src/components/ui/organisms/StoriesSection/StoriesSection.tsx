'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { StoriesSectionProps } from './StoriesSection.types';

export const StoriesSection = ({ onViewAll, className }: StoriesSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
  };

  const stories = [
    {
      id: 1,
      brand: 'IND',
      name: 'Aanya Sharma',
      role: 'Fashion & Lifestyle Influencer',
      location: 'Hyderabad',
      videoSrc: '/assets/gifs/success-story-1.gif',
      headline: 'Finally, a platform that gets influencers.',
      testimonial:
        "Before Influmojo, I used to spend weeks chasing brand managers. Now, I just log in, apply, and get collaborations that fit my vibe. It's influencer marketing made simple.",
      rating: '4.9',
      views: '4.2M+ Views',
      reach: '250k+ Reach',
      overlayName: 'Ananya Sharme',
      overlayTag: 'Fashion',
    },
    {
      id: 2,
      brand: 'Paytm',
      name: 'Paytm',
      role: 'Brand Manager, D2C Beauty Brand',
      location: undefined,
      videoSrc: '/assets/gifs/success-story-2.gif',
      headline: 'We discovered influencers who actually drive sales.',
      testimonial:
        'Influmojo helped us identify micro-influencers with real engagement. Within two weeks, our campaign generated a 4.5x ROI — all tracked in one place.',
      rating: '4.8',
      views: '3.1M+ Views',
      reach: '180k+ Reach',
      overlayName: 'Ananya Sharme',
      overlayTag: 'Beauty',
    },
  ];

  return (
    <section
      className={cn(
        'relative w-full px-4 md:px-[60px] 2xl:px-[80px]',
        className
      )}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 'min(1920px, 100vw)' }}>
        {/* Badge */}
        <button
          className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{
            width: 'auto',
            height: 'clamp(34px, 5.28vh, 39px)',
            background: '#F37135',
            borderRadius: '100px',
            padding: 'clamp(8px, 1.35vh, 10px) clamp(12px, 1.3vw, 16px)',
            fontSize: 'clamp(12px, 2.17vh, 16px)',
            lineHeight: '120%',
            marginBottom: 'clamp(12px, 2.44vh, 18px)',
          }}
        >
          Success Stories
        </button>

        {/* Flex Container - Heading (Left) and Controls (Right) */}
        <div 
          className="flex items-start justify-between"
          style={{
            marginBottom: 'clamp(12px, 2.44vh, 18px)',
          }}
        >
          {/* Left - Heading - Two different fonts on a single line */}
          <div
            style={{
              maxWidth: 'clamp(500px, 44.44vw, 640px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              gap: 'clamp(6px, 1vw, 12px)',
            }}
          >
            <h2
              className="font-roboto-serif text-tertiary"
              style={{
                fontSize: 'clamp(24px, 4.4vh, 34px)',
                lineHeight: '110%',
                letterSpacing: '-0.5px',
                color: '#20536D',
                marginBottom: 0,
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              The Receipts Are Clear: Real Flex, Zero Cap.
            </h2>

            <p
              className="font-roboto text-tertiary"
              style={{
                fontSize: 'clamp(19px, 2.5vh, 22px)',
                fontWeight: 500,
                lineHeight: '150%',
                color: '#20536D',
                marginBottom: 0,
                whiteSpace: 'nowrap',
              }}
            >
              Hear It From The Real Ones.
            </p>
          </div>

          {/* Right - View All and Navigation */}
          <div 
            className="flex items-center flex-shrink-0"
            style={{
              alignSelf: 'flex-end',
            }}
          >
            {/* View All Button */}
            <button
              onClick={onViewAll}
              className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
              style={{
                width: 'auto',
                minWidth: 'clamp(80px, 6.67vw, 96px)',
                height: 'clamp(30px, 4.60vh, 34px)',
                background: '#F37135',
                borderRadius: '100px',
                padding: 'clamp(8px, 1.35vh, 10px) clamp(18px, 1.67vw, 24px)',
                fontSize: 'clamp(10px, 1.62vh, 12px)',
                lineHeight: '120%',
              }}
            >
              View All
            </button>

            {/* Arrow Buttons */}
            <div className="flex ml-4" style={{ gap: 'clamp(8px, 1.11vw, 12px)' }}>
              <button
                onClick={handlePrevious}
                className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200"
                style={{
                  width: 'clamp(36px, 4.06vh, 40px)',
                  height: 'clamp(36px, 4.06vh, 40px)',
                  background: '#20536D',
                }}
              >
                <svg
                  width="20"
                  height="20"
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
                onClick={handleNext}
                className="rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 hover:opacity-90 hover:scale-105 transition-all duration-200"
                style={{
                  width: 'clamp(36px, 4.06vh, 40px)',
                  height: 'clamp(36px, 4.06vh, 40px)',
                  background: '#20536D',
                }}
              >
                <svg
                  width="20"
                  height="20"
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

        {/* Stories Cards */}
        <div className="flex gap-6">
          {stories.map((story) => (
            <div
              key={story.id}
              className="flex-1 bg-[#F8F4E8] rounded-2xl overflow-hidden relative"
              style={{
                borderRadius: '12px',
                minWidth: 0, // Prevents flex items from overflowing
              }}
            >
              {/* SVG Background Decoration - Bottom Right */}
              <svg
                className="absolute bottom-0 right-0 pointer-events-none"
                style={{
                  width: 'clamp(100px, 16.24vh, 120px)',
                  height: 'clamp(100px, 16.24vh, 120px)',
                }}
                viewBox="0 0 207 203"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.15">
                  <path d="M24.5536 12.6475C29.5035 12.6475 33.5582 14.2448 36.7528 17.4218C39.9299 20.5989 41.5272 24.6711 41.5272 29.621C41.5272 34.5709 39.9299 38.6256 36.7528 41.8202C33.5758 44.9973 29.5035 46.5946 24.5536 46.5946C19.6037 46.5946 15.549 45.0148 12.3544 41.8202C9.17738 38.6256 7.58008 34.5533 7.58008 29.6035C7.58008 24.6536 9.17738 20.5989 12.3544 17.4218C15.5315 14.2448 19.6037 12.6475 24.5536 12.6475Z" fill="#20536D"/>
                  <path d="M207.594 133.27V203.077H173.735V133.55C173.735 126.266 171.506 120.421 167.065 115.963C162.659 111.522 156.691 109.345 149.231 109.345C141.771 109.345 135.803 111.522 131.275 115.963C126.746 120.421 124.482 126.266 124.482 133.55V144.609C124.482 148.067 126.325 151.244 129.291 152.964L144.088 161.512L129.309 170.025C126.307 171.745 124.482 174.922 124.482 178.38V203.095H90.675V178.661C90.675 175.203 88.832 172.009 85.848 170.288L70.6122 161.512L85.8655 152.683C88.8495 150.963 90.675 147.786 90.675 144.328V133.55C90.675 126.266 88.4458 120.421 84.0049 115.963C79.5641 111.522 73.6312 109.345 66.1713 109.345C58.7114 109.345 52.7259 111.522 48.2148 115.963C43.6862 120.421 41.4219 126.266 41.4219 133.55V203.077H7.58008V54.8262H41.4394V85.0872C45.5994 82.1383 50.2509 79.8214 55.3763 78.0836C60.5018 76.3283 66.0133 75.4858 71.9111 75.4858C79.1955 75.4858 85.9709 76.8023 92.2197 79.4001C98.486 81.9979 103.945 85.7015 108.649 90.5812C113.669 85.7191 119.637 82.0154 126.606 79.4001C133.539 76.8023 141.069 75.4858 149.231 75.4858C157.393 75.4858 165.573 76.9076 172.664 79.7687C179.791 82.6474 185.952 86.6143 191.165 91.7573C196.36 96.8651 200.433 102.973 203.259 110.1C206.137 117.226 207.594 124.967 207.594 133.27Z" fill="#20536D"/>
                </g>
              </svg>

              <div className="flex flex-col lg:flex-row relative z-10" style={{ padding: 'clamp(8px, 1.5vh, 16px)' }}>
                {/* Left Side - Video */}
                <div
                  className="relative overflow-hidden flex-shrink-0"
                  style={{
                    width: '100%',
                    height: 'clamp(340px, 34vh, 480px)',
                    minWidth: 'clamp(130px, 13.89vw, 200px)',
                    maxWidth: 'clamp(130px, 13.89vw, 200px)',
                  }}
                >
                  {/* Glass border effect */}
                  <div
                    className="absolute inset-0 rounded-[10px] pointer-events-none z-10"
                    style={{
                      background: 'rgba(211, 211, 211, 0.5)',
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      maskComposite: 'exclude',
                      padding: '2px',
                    }}
                  />
                  <div
                    className="relative overflow-hidden bg-gray-900"
                    style={{
                      borderRadius: '10px',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <img
                      src={story.videoSrc}
                      alt="Brand Story"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Play/Pause and Volume Controls */}
                  <div
                    className="absolute top-3 left-1/2 transform -translate-x-1/2 flex items-center gap-2 rounded-full"
                    style={{
                      background: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(4px)',
                      padding: '4px 8px',
                      zIndex: 20,
                    }}
                  >
                    <img
                      src="/assets/icons/play.png"
                      alt="Play/Pause"
                      style={{
                        width: 'clamp(16px, 2.5vh, 20px)',
                        height: 'clamp(16px, 2.5vh, 20px)',
                      }}
                    />
                    <img
                      src="/assets/icons/volume.png"
                      alt="Volume"
                      style={{
                        width: 'clamp(16px, 2.5vh, 20px)',
                        height: 'clamp(16px, 2.5vh, 20px)',
                      }}
                    />
                  </div>

                  {/* Profile Info */}
                  <div
                    className="absolute z-10 flex flex-col"
                    style={{ 
                      bottom: 'clamp(16px, 2.8vh, 24px)', 
                      left: 'clamp(12px, 1.25vw, 16px)',
                      right: 'clamp(12px, 1.25vw, 16px)',
                      gap: 'clamp(4px, 0.8vh, 6px)',
                      width: 'calc(100% - clamp(24px, 2.5vw, 32px))',
                    }}
                  >
                    <div className="flex items-center w-full min-w-0" style={{ gap: 'clamp(6px, 0.8vw, 8px)' }}>
                      <div
                        className="rounded-full bg-white overflow-hidden flex-shrink-0"
                        style={{
                          width: 'clamp(24px, 4vh, 32px)',
                          height: 'clamp(24px, 4vh, 32px)',
                          borderRadius: '999px',
                          border: '1px solid rgba(255, 255, 255, 0.4)',
                        }}
                      >
                        <img
                          src="/assets/media/images/pic testimonial.png"
                          alt={story.overlayName ?? story.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span
                        className="text-white font-poppins font-semibold truncate flex-1 min-w-0"
                        style={{ 
                          fontSize: 'clamp(11px, 1.8vh, 13px)', 
                          lineHeight: '100%',
                        }}
                      >
                        {story.overlayName ?? story.name}
                      </span>
                      <div
                        className="flex items-center justify-center rounded-full flex-shrink-0"
                        style={{
                          minHeight: 'clamp(17px, 2.57vh, 19px)',
                          padding: '2px clamp(4px, 0.5vw, 6px)',
                          background: 'rgba(255, 255, 255, 0.25)',
                          border: '0.5px solid rgba(255, 255, 255, 0.5)',
                          backdropFilter: 'blur(50px)',
                          WebkitBackdropFilter: 'blur(50px)',
                          marginLeft: 'clamp(4px, 0.8vw, 8px)',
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
                          {story.overlayTag ?? story.brand ?? 'Lifestyle'}
                        </span>
                      </div>
                    </div>
                    <span
                      className="text-white font-poppins font-medium"
                      style={{
                        fontSize: 'clamp(9px, 1.5vh, 11px)',
                        lineHeight: '100%',
                      }}
                    >
                      by Influmojo
                    </span>
                  </div>
                </div>

                {/* Right Side - Content (Replicated from Testimonials) */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    {/* Name and Rating */}
                    <div className="flex items-center justify-between mb-3">
                      <h3
                        className="font-roboto font-bold text-tertiary"
                        style={{
                          fontSize: 'clamp(20px, 3vh, 28px)',
                          lineHeight: '120%',
                        }}
                      >
                        {story.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <span
                          className="font-roboto font-bold text-textGray"
                          style={{ fontSize: 'clamp(12px, 1.8vh, 14px)' }}
                        >
                          IND / {story.rating}
                        </span>
                        <span className="text-[#F37135]" style={{ fontSize: 'clamp(14px, 2vh, 18px)' }}>
                          ★
                        </span>
                      </div>
                    </div>

                    {/* Headline */}
                    <p
                      className="font-roboto font-semibold text-tertiary mb-3"
                      style={{
                        fontSize: 'clamp(16px, 2.5vh, 20px)',
                        lineHeight: '120%',
                      }}
                    >
                      {story.headline}
                    </p>

                    {/* Testimonial */}
                    <p
                      className="font-roboto text-textGray mb-4"
                      style={{
                        fontSize: 'clamp(12px, 1.8vh, 16px)',
                        lineHeight: '150%',
                        fontWeight: 400,
                      }}
                    >
                      {story.testimonial}
                    </p>

                    {/* Attribution */}
                    <p
                      className="font-roboto text-textGray"
                      style={{
                        fontSize: 'clamp(11px, 1.6vh, 14px)',
                        lineHeight: '140%',
                      }}
                    >
                      – {story.name}, {story.role}
                      {story.location ? ` (${story.location})` : ''}
                    </p>

                    {/* Border */}
                    <div
                      style={{
                        borderTop: '1px solid #20536D33',
                        marginTop: 'clamp(12px, 2vh, 16px)',
                        marginBottom: 'clamp(8px, 1vh, 12px)',
                      }}
                    />
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-col gap-2">
                    <div>
                      <span
                        className="font-poppins font-bold text-[#F37135]"
                        style={{
                          fontSize: 'clamp(40px, 5.5vh, 52px)',
                          lineHeight: '120%',
                        }}
                      >
                        {story.views}
                      </span>
                    </div>
                    <div>
                      <span
                        className="font-poppins font-bold text-[#F37135]"
                        style={{
                          fontSize: 'clamp(40px, 5.5vh, 52px)',
                          lineHeight: '120%',
                        }}
                      >
                        {story.reach}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

