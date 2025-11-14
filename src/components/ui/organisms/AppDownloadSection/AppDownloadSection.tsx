'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { AppDownloadBanner } from '@/components/ui/molecules/AppDownloadBanner';
import { AppDownloadSectionProps } from './AppDownloadSection.types';

export const AppDownloadSection = ({
  className,
  onGooglePlayClick,
  onAppStoreClick,
  showBanner = false,
}: AppDownloadSectionProps) => {
  return (
    <section className={cn('relative w-full bg-white px-0 overflow-hidden', className)}>
      <div className="w-full pt-[clamp(50px, 7.81vh, 60px)] pb-[clamp(60px,9vh,80px)]">
        {showBanner && (
          <div className="w-full">
            <AppDownloadBanner />
          </div>
        )}

        <div className={showBanner ? 'mt-[clamp(56px,8vh,72px)]' : ''}>
          <div className="relative w-full bg-[#F8F4E8] overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'url(/assets/media/images/appdownload%20bg.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'top center',
                backgroundRepeat: 'no-repeat',
                opacity: 0.02,
              }}
            />

            <div
              className="relative z-10 mx-auto w-full px-4 md:px-[60px] 2xl:px-[80px]"
              style={{
                maxWidth: 'min(1920px, 100vw)',
                paddingTop: 'clamp(16px,3vh,24px)',
                paddingBottom: 'clamp(4px,1vh,12px)',
              }}
            >
          <div
            className="absolute pointer-events-none"
            style={{
              width: 'clamp(260px, 24vw, 360px)',
              height: 'clamp(260px, 42vh, 360px)',
              left: 'clamp(580px, 68vw, 960px)',
              bottom: 0,
              opacity: 0.8,
            }}
          >
                <img
                  src="/assets/logo/mojo-2.png"
                  alt=""
                  className="w-full h-full object-contain"
                  style={{
                    objectPosition: 'bottom center',
                  }}
                />
              </div>

              <div className="relative flex w-full flex-1 items-end md:items-center">
                <div
                  className="flex items-start"
                  style={{
                    gap: 'clamp(12px, 1.39vw, 20px)',
                  }}
                >
                  <div
                    style={{
                      width: 'clamp(80px, 7.64vw, 110px)',
                      height: 'clamp(80px, 14.88vh, 110px)',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src="/assets/logo/mojo-1.png"
                      alt="Influmojo App"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex flex-col" style={{ gap: 'clamp(10px, 2.08vh, 16px)' }}>
                    <h2
                      className="font-roboto-serif font-semibold"
                      style={{
                        fontSize: 'clamp(26px, 4.6vh, 34px)',
                        lineHeight: '1.1',
                        letterSpacing: '0%',
                        color: '#20536D',
                        maxWidth: 'clamp(380px, 38.89vw, 560px)',
                      }}
                    >
                      India's First Instant Influencer Marketplace App
                    </h2>

                    <div
                      style={{
                        maxWidth: 'clamp(420px, 40vw, 580px)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'clamp(2px, 0.4vh, 4px)',
                      }}
                    >
                      <p
                        className="font-roboto"
                        style={{
                          fontSize: 'clamp(18px, 3.13vh, 20px)',
                          fontWeight: 400,
                          lineHeight: '130%',
                          letterSpacing: '0%',
                          color: '#20536D',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Built for brands and influencers who want it fast, fair, and transparent.
                      </p>
                      <p
                        className="font-roboto"
                        style={{
                          fontSize: 'clamp(18px, 3.13vh, 20px)',
                          fontWeight: 400,
                          lineHeight: '130%',
                          letterSpacing: '0%',
                          color: '#20536D',
                        }}
                      >
                        Instant, verified, and seamless&nbsp;&mdash;&nbsp;All in one app.
                      </p>
                    </div>

                    <div className="flex items-center" style={{ gap: 'clamp(10px, 1.2vw, 18px)' }}>
                      <div className="flex items-center" style={{ gap: 'clamp(2px, 0.28vw, 4px)' }}>
                        {[...Array(5)].map((_, i) => (
                          <img
                            key={i}
                            src="/assets/icons/star.png"
                            alt=""
                            style={{
                              width: 'clamp(14px, 2.30vh, 17px)',
                              height: 'clamp(14px, 2.30vh, 17px)',
                            }}
                          />
                        ))}
                      </div>
                      <span
                        className="Roboto"
                        style={{
                          fontSize: 'clamp(13px, 2.17vh, 16px)',
                          fontWeight: 400,
                          lineHeight: '1.0',
                          letterSpacing: '0%',
                          color: '#20536D',
                        }}
                      >
                        Trusted by 15,000+ Users
                      </span>
                    </div>

                    <div
                      className="flex w-full justify-end"
                      style={{
                        marginTop: 'clamp(10px, 2vh, 16px)',
                        paddingRight: 0,
                        marginRight: 'clamp(-186px, -19vw, -110px)',
                      }}
                    >
                      <div
                        className="flex flex-col items-center"
                        style={{ gap: 'clamp(6px, 1vw, 16px)' }}
                      >
                        <h3
                          className="font-roboto font-semibold text-center"
                          style={{
                            fontSize: 'clamp(14px, 2.44vh, 18px)',
                            lineHeight: '1.1',
                            letterSpacing: '0%',
                            color: '#20536D',
                          }}
                        >
                          Download influmojo App
                        </h3>
                        <div
                          className="flex items-center justify-center"
                          style={{
                            gap: 'clamp(10px, 1.4vw, 20px)',
                          }}
                        >
                          <button
                            onClick={onGooglePlayClick}
                            className="hover:opacity-90 transition-opacity cursor-pointer"
                            style={{
                              width: 'clamp(100px, 8.68vw, 125px)',
                              height: 'clamp(30px, 4.87vh, 36px)',
                            }}
                          >
                            <img
                              src="/assets/icons/gplay.png"
                              alt="Get it on Google Play"
                              className="w-full h-full object-contain"
                            />
                          </button>
                          <button
                            onClick={onAppStoreClick}
                            className="hover:opacity-90 transition-opacity cursor-pointer"
                            style={{
                              width: 'clamp(100px, 8.68vw, 125px)',
                              height: 'clamp(30px, 4.87vh, 36px)',
                            }}
                          >
                            <img
                              src="/assets/icons/appstore.png"
                              alt="Download on the App Store"
                              className="w-full h-full object-contain"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute flex-shrink-0 flex items-end justify-center"
                  style={{
                    width: 'clamp(320px, 28vw, 420px)',
                    height: 'clamp(226px, 36vh, 290px)',
                    right: 'clamp(-80px, -9vw, -16px)',
                    bottom: '-6px',
                  }}
                >
                  <img
                    src="/assets/media/images/Phons.png"
                    alt="Influmojo App"
                    className="w-full h-full object-contain"
                    style={{
                      objectPosition: 'bottom center',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

