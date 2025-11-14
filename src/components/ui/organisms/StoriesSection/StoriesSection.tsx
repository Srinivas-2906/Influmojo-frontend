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
      brand: 'Alcon',
      videoSrc: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
      testimonial: 'Brands were low-key stressed doing slow deals. We cut the chaos and got this campaign live in under 7 days. The content hit different—a 5.5% engagement rate is major. When the platform is platforming, you skip the manual grind and get that guaranteed It\'s a lifestyle.',
    },
    {
      id: 2,
      brand: 'asics',
      videoSrc: '/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif',
      testimonial: 'Brands were low-key stressed doing slow deals. We cut the chaos and got this campaign live in under 7 days. The content hit different—a 5.5% engagement rate is major. When the platform is platforming, you skip the manual grind and get that guaranteed It\'s a lifestyle.',
    },
  ];

  return (
    <section
      className={cn(
        'relative w-full px-4 md:px-[60px]',
        className
      )}
      style={{
        paddingTop: 'clamp(30px, 4.06vh, 40px)',
        paddingBottom: 'clamp(30px, 4.06vh, 40px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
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
          {/* Left - Heading */}
          <div
            style={{
              maxWidth: 'clamp(500px, 44.44vw, 640px)',
            }}
          >
            <h2 
              className="font-poppins font-bold"
              style={{
                fontSize: 'clamp(20px, 4.06vh, 30px)',
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
                marginBottom: '4px',
              }}
            >
              The Receipts Are Clear: Real Flex, Zero Cap.
            </h2>
            
            <h3
              className="font-alice"
              style={{
                fontSize: 'clamp(16px, 2.9vh, 22px)', // Reduced
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '0%',
                color: '#20536D',
              }}
            >
              Hear It From The Real Ones.
            </h3>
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
              }}
            >
              {/* SVG Background Decoration - Bottom Right */}
              <svg
                className="absolute bottom-0 right-0 pointer-events-none"
                style={{
                  width: '120px',
                  height: '120px',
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
                  className="relative overflow-visible flex-shrink-0"
                  style={{
                    width: '100%',
                    height: 'clamp(340px, 34vh, 480px)',
                    minWidth: 'clamp(130px, 16vw, 190px)',
                    maxWidth: '190px',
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
                  <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
                    <div
                      className="rounded-full bg-white"
                      style={{
                        width: 'clamp(32px, 5vh, 40px)',
                        height: 'clamp(32px, 5vh, 40px)',
                      }}
                    />
                    <span className="text-white font-poppins font-medium" style={{ fontSize: 'clamp(12px, 1.8vh, 14px)' }}>
                      Aanaya Sharma
                    </span>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="flex-1 flex flex-col justify-center items-center" style={{ padding: 'clamp(24px, 4vh, 36px) clamp(24px, 3vw, 40px)' }}>
                  <div className="w-full flex flex-col items-center">
                    {/* Brand Name */}
                    <h3 
                      className="font-poppins font-bold text-[#F37135] mb-4 text-center"
                      style={{
                        fontSize: 'clamp(20px, 3vh, 28px)',
                        lineHeight: '120%',
                        marginBottom: 'clamp(12px, 2vh, 20px)',
                        fontWeight: 900,
                      }}
                    >
                      {story.brand}
                    </h3>

                    {/* Testimonial */}
                    <p 
                      className="font-poppins text-textGray mb-6 text-left"
                      style={{
                        fontSize: 'clamp(14px, 2vh, 16px)',
                        lineHeight: '150%',
                        fontWeight: 400,
                        marginBottom: 'clamp(20px, 3vh, 32px)',
                      }}
                    >
                      {story.testimonial}
                    </p>

                    {/* Read More Button */}
                    <button
                      className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90"
                      style={{
                        width: 'auto',
                        padding: 'clamp(8px, 1.35vh, 10px) clamp(18px, 2vw, 24px)',
                        background: '#F37135',
                        borderRadius: '100px',
                        fontSize: 'clamp(12px, 1.8vh, 14px)',
                        lineHeight: '120%',
                      }}
                    >
                      Read More
                    </button>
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

