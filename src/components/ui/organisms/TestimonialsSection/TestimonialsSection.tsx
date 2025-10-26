'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { TestimonialsSectionProps } from './TestimonialsSection.types';

export const TestimonialsSection = ({ onViewAll, className }: TestimonialsSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Aanya Sharma',
      role: 'Fashion & Lifestyle Creator',
      location: 'Hyderabad',
      videoSrc: '/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif',
      headline: 'Finally, a platform that gets creators.',
      testimonial: 'Before Influmojo, I used to spend weeks chasing brand managers. Now, I just log in, apply, and get collaborations that fit my vibe. It\'s influencer marketing made simple.',
      rating: '4.8',
      views: '2.4M+ Views',
      reach: '100k+ Reach',
    },
    {
      id: 2,
      name: 'Paytm',
      role: 'Brand Manager',
      company: 'D2C Beauty Brand',
      videoSrc: '/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif',
      headline: 'We discovered creators who actually drive sales.',
      testimonial: 'Influmojo helped us identify micro-influencers with real engagement. Within two weeks, our campaign generated a 4.5x ROI — all tracked in one place.',
      rating: '4.8',
      views: '2.4M+ Views',
      reach: '100k+ Reach',
    },
  ];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      className={cn(
        'relative w-full px-4 md:px-[74px]',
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
          Testimonials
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
              See What Our Community is Saying,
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
              Hear It From Our Influencers & Partners.
            </h3>
          </div>

          {/* Right - View All and Arrows */}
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

        {/* Testimonial Cards */}
        <div className="flex gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex-1 bg-[#F8F4E8] rounded-2xl overflow-hidden"
              style={{
                borderRadius: '12px',
              }}
            >
              <div className="flex flex-col lg:flex-row" style={{ padding: 'clamp(8px, 1.5vh, 16px)' }}>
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
                      src={testimonial.videoSrc}
                      alt={testimonial.name}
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
                      {testimonial.name}
                    </span>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    {/* Name and Rating on same line */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 
                        className="font-poppins font-bold text-tertiary"
                        style={{
                          fontSize: 'clamp(20px, 3vh, 28px)',
                          lineHeight: '120%',
                        }}
                      >
                        {testimonial.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <span className="font-poppins font-bold text-textGray" style={{ fontSize: 'clamp(12px, 1.8vh, 14px)' }}>
                          XYZ / {testimonial.rating}
                        </span>
                        <span className="text-[#F37135]" style={{ fontSize: 'clamp(14px, 2vh, 18px)' }}>★</span>
                      </div>
                    </div>

                    {/* Headline */}
                    <p 
                      className="font-poppins font-semibold text-tertiary mb-3"
                      style={{
                        fontSize: 'clamp(16px, 2.5vh, 20px)',
                        lineHeight: '120%',
                      }}
                    >
                      {testimonial.headline}
                    </p>

                    {/* Testimonial */}
                    <p 
                      className="font-alice text-textGray mb-4"
                      style={{
                        fontSize: 'clamp(12px, 1.8vh, 16px)',
                        lineHeight: '150%',
                        fontWeight: 400,
                      }}
                    >
                      {testimonial.testimonial}
                    </p>

                    {/* Attribution */}
                    <p 
                      className="font-poppins text-textGray"
                      style={{
                        fontSize: 'clamp(11px, 1.6vh, 14px)',
                        lineHeight: '140%',
                      }}
                    >
                      - {testimonial.role ? `${testimonial.name}, ${testimonial.role} (${testimonial.location}).` : `${testimonial.name}, ${testimonial.company}`}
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
                        {testimonial.views}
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
                        {testimonial.reach}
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

