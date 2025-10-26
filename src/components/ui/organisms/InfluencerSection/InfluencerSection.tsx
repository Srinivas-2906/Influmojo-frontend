'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { InfluencerSectionProps } from './InfluencerSection.types';

export const InfluencerSection = ({
  onRegisterInfluencer,
  onHowItWorks,
  className,
}: InfluencerSectionProps) => {
  const [isPaused1, setIsPaused1] = useState(false);
  const [isMuted1, setIsMuted1] = useState(true);
  const [isPaused2, setIsPaused2] = useState(false);
  const [isMuted2, setIsMuted2] = useState(true);

  const features = [
    {
      iconSrc: "/assets/icons/i'm-influencer-bullet-icon-1.png",
      text: "Fair Deals. Instant Collabs. Assured Payments."
    },
    {
      iconSrc: "/assets/icons/i'm-influencer-bullet-icon-2.png",
      text: "Your Own Personal Manager — Without the Cost."
    },
    {
      iconSrc: "/assets/icons/i'm-influencer-bullet-icon-3.png",
      text: "Campaigns to apply for Every Influencer."
    },
    {
      iconSrc: "/assets/icons/i'm-influencer-bullet-icon-4.png",
      text: "Transparent. Trusted Influencer-First."
    }
  ];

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
        {/* I'm Influencer Button */}
        <button
          className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90 mb-4"
          style={{
            width: 'auto',
            height: 'clamp(34px, 5.28vh, 39px)',
            background: '#F37135',
            borderRadius: '100px',
            padding: 'clamp(8px, 1.35vh, 10px) clamp(12px, 1.3vw, 16px)',
            fontSize: 'clamp(12px, 2.17vh, 16px)',
            lineHeight: '120%',
          }}
        >
          I'm Influencer
        </button>
        <div 
          className="relative overflow-hidden bg-[#F8F4E8]"
          style={{
            borderRadius: '14px',
            minHeight: 'clamp(600px, 60vh, 872px)',
          }}
        >
          <div className="relative z-10 py-16">
            <div className="flex justify-center w-full items-center">
              <div 
                className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12 w-full max-w-[90%]"
              >
                {/* Left Side - Content (Inverted) */}
                <div 
                  className="flex flex-col flex-shrink-0 order-2 lg:order-1"
                  style={{
                    width: 'clamp(300px, 40vw, 550px)',
                    gap: 'clamp(16px, 3vh, 24px)',
                  }}
                >
                  {/* Main Heading */}
                  <h1 
                    className="text-tertiary font-poppins font-bold"
                    style={{
                      fontSize: 'clamp(20px, 4.06vh, 30px)',
                      lineHeight: '120%',
                      letterSpacing: '0%',
                      color: '#20536D',
                      marginBottom: '4px',
                    }}
                  >
                    Get Discovered. Get Paid !
                  </h1>

                  {/* Sub Heading */}
                  <p 
                    className="text-tertiary font-alice"
                    style={{
                      fontSize: 'clamp(18px, 3.25vh, 24px)',
                      lineHeight: '120%',
                      fontWeight: 400,
                      letterSpacing: '0%',
                      color: '#20536D',
                    }}
                  >
                    Hey Influencer, find legit brands, create fire content, and watch your influence turn into real impact. All hustle, no hassle — that's Influmojo.
                  </p>

                  {/* Features Section */}
                  <div className="flex flex-col" style={{ gap: 'clamp(12px, 2vh, 16px)' }}>
                    <h2 
                      className="text-tertiary font-poppins font-semibold"
                      style={{
                        fontSize: 'clamp(16px, 2.5vh, 20px)',
                        lineHeight: '120%',
                      }}
                    >
                      Benefits for influencer:
                    </h2>

                    {/* Features List */}
                    <div className="flex flex-col pl-6" style={{ gap: 'clamp(8px, 1.5vh, 12px)' }}>
                      {features.map((feature, index) => (
                        <div 
                          key={index}
                          className="flex items-center gap-3"
                        >
                          <div 
                            className="flex items-center justify-center text-secondary"
                            style={{
                              width: 'clamp(20px, 3vh, 24px)',
                              height: 'clamp(20px, 3vh, 24px)',
                              flexShrink: 0,
                            }}
                          >
                            <img 
                              src={feature.iconSrc} 
                              alt=""
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span 
                            className="text-tertiary font-alice"
                            style={{
                              fontSize: 'clamp(14px, 2vh, 18px)',
                              lineHeight: '130%',
                              fontWeight: 400,
                            }}
                          >
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div 
                    className="flex flex-col sm:flex-row gap-4"
                    style={{
                      marginTop: 'clamp(8px, 2vh, 16px)',
                    }}
                  >
                    {/* Register as Influencer Button */}
                    <button
                      onClick={onRegisterInfluencer}
                      className="font-poppins font-semibold text-white transition-all duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-secondary"
                      style={{
                        background: '#F37135',
                        borderRadius: '100px',
                        padding: 'clamp(6px, 1vh, 10px) clamp(40px, 6vw, 56px)',
                        fontSize: 'clamp(14px, 2vh, 16px)',
                        minHeight: 'clamp(36px, 4vh, 44px)',
                      }}
                    >
                      Register as Influencer
                    </button>

                    {/* How it Works Button */}
                    <button
                      onClick={onHowItWorks}
                      className="font-poppins font-semibold border-2 transition-all duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-tertiary"
                      style={{
                        background: 'transparent',
                        borderColor: '#20536D',
                        color: '#20536D',
                        borderRadius: '100px',
                        padding: 'clamp(6px, 1vh, 10px) clamp(40px, 6vw, 56px)',
                        fontSize: 'clamp(14px, 2vh, 16px)',
                        minHeight: 'clamp(36px, 4vh, 44px)',
                      }}
                    >
                      How it Works?
                    </button>
                  </div>
                </div>

                {/* Right Side - Media Cards (Inverted) */}
                <div 
                  className="flex flex-col sm:flex-row gap-4 lg:gap-6 items-start flex-shrink-0 order-1 lg:order-2"
                >
                  {/* Card 1 - Portrait */}
                                     <div
                     className="relative overflow-visible"
                     style={{
                       borderRadius: '10px',
                       width: 'clamp(130px, 15vw, 190px)',  // Slightly increased width
                       height: 'clamp(340px, 34vh, 480px)',
                       flexShrink: 0,
                       marginTop: 'clamp(12px, 1.5vh, 24px)',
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
                      className="relative overflow-hidden bg-gray-200"
                      style={{
                        borderRadius: '10px',
                        width: '100%',
                        height: '100%',
                      }}
                    >
                      <img
                        src="/assets/gifs/729a27f8e4c5395070431b1552f2d4dbb0a558d0.gif"
                        alt="Portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Top Controls */}
                    <div
                      className="absolute top-3 left-1/2 transform -translate-x-1/2 z-10 flex items-center gap-2 rounded-full"
                      style={{
                        background: 'rgba(255, 255, 255, 0.15)',
                        backdropFilter: 'blur(4px)',
                        padding: '4px 8px',
                      }}
                    >
                      <button
                        onClick={() => setIsPaused1(!isPaused1)}
                        className="flex items-center justify-center hover:opacity-80 transition-opacity"
                        style={{
                          width: 'clamp(16px, 2.5vh, 20px)',
                          height: 'clamp(16px, 2.5vh, 20px)',
                        }}
                      >
                        <img
                          src="/assets/icons/play.png"
                          alt={isPaused1 ? 'Play' : 'Pause'}
                          className="w-full h-full object-contain"
                        />
                      </button>
                      <button
                        onClick={() => setIsMuted1(!isMuted1)}
                        className="flex items-center justify-center hover:opacity-80 transition-opacity"
                        style={{
                          width: 'clamp(16px, 2.5vh, 20px)',
                          height: 'clamp(16px, 2.5vh, 20px)',
                        }}
                      >
                        <img
                          src="/assets/icons/volume.png"
                          alt={isMuted1 ? 'Unmute' : 'Mute'}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Card 2 - Scenic */}
                                     <div
                     className="relative overflow-visible"
                     style={{
                       borderRadius: '10px',
                       width: 'clamp(130px, 15vw, 190px)',  // Slightly increased width
                       height: 'clamp(340px, 34vh, 480px)',
                       flexShrink: 0,
                       marginTop: 'clamp(-12px, -1.5vh, -24px)',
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
                      className="relative overflow-hidden bg-gray-200"
                      style={{
                        borderRadius: '10px',
                        width: '100%',
                        height: '100%',
                      }}
                    >
                      <img
                        src="/assets/gifs/deacdfd2d77bbfcb77b66c069745243ff7f60317.gif"
                        alt="Scenic"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Top Controls */}
                    <div
                      className="absolute top-3 left-1/2 transform -translate-x-1/2 z-10 flex items-center gap-2 rounded-full"
                      style={{
                        background: 'rgba(255, 255, 255, 0.15)',
                        backdropFilter: 'blur(4px)',
                        padding: '4px 8px',
                      }}
                    >
                      <button
                        onClick={() => setIsPaused2(!isPaused2)}
                        className="flex items-center justify-center hover:opacity-80 transition-opacity"
                        style={{
                          width: 'clamp(16px, 2.5vh, 20px)',
                          height: 'clamp(16px, 2.5vh, 20px)',
                        }}
                      >
                        <img
                          src="/assets/icons/play.png"
                          alt={isPaused2 ? 'Play' : 'Pause'}
                          className="w-full h-full object-contain"
                        />
                      </button>
                      <button
                        onClick={() => setIsMuted2(!isMuted2)}
                        className="flex items-center justify-center hover:opacity-80 transition-opacity"
                        style={{
                          width: 'clamp(16px, 2.5vh, 20px)',
                          height: 'clamp(16px, 2.5vh, 20px)',
                        }}
                      >
                        <img
                          src="/assets/icons/volume.png"
                          alt={isMuted2 ? 'Unmute' : 'Mute'}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

