'use client';

import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  useMemo,
  useLayoutEffect,
} from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Users, ShoppingCart, ShieldCheck, Rocket } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import {
  AdvantageStep,
  InfluMojoAdvantageSectionProps,
} from './InfluMojoAdvantageSection.types';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

const DEFAULT_STEPS: AdvantageStep[] = [
  {
    id: 'instant-collaborations',
    title: 'Instant Collaborations',
    description:
      'Discover → Add to Cart → Pay → Done.\nLaunch verified influencer campaigns in minutes.',
    icon: '/assets/icons/brand--icons/Instant Collab.png',
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Preview of instant collaboration flow',
    },
  },
  {
    id: 'verified-creators',
    title: '24×7 Brand Support',
    description:
      'Help whenever you need it.\n\nOur team\'s always available to keep your collaborations running smoothly.',
    icon: '/assets/icons/brand--icons/7 Brand Support.png',
    media: {
      type: 'image',
      src: '/assets/media/images/Dashboard.png',
      alt: 'Verified creator dashboard preview',
    },
  },
  {
    id: 'smart-checkout',
    title: 'Track Everything',
    description:
      'Monitor live progress, payments, engagement, reach, and clicks -All from one smart, transparent dashboard.',
    icon: '/assets/icons/brand--icons/Track.png',
    media: {
      type: 'video',
      src: '/assets/media/videos/work-1.mp4',
      poster: '/assets/media/images/work-1.jpg',
      alt: 'Smart checkout video walkthrough',
    },
  },
  {
    id: 'campaign-launch',
    title: 'Effortless Campaigns',
    description:
      'Post your campaign → Get influencer applications→\n\nCollaborate instantly with verified influencers.',
    icon: '/assets/icons/brand--icons/Nationwide Campaigns.png',
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Campaign performance analytics preview',
    },
  },
];

const ICON_SIZE = 50;
const INTERSECTION_LEFT = 160;
const DEFAULT_SLIDE_HEIGHT = 150;
const ICON_SPACING = 144;
const INTERSECTION_LEFT_CSS = `clamp(16px, ${(INTERSECTION_LEFT / 1440) * 100}vw, ${INTERSECTION_LEFT}px)`;
const TEXT_MARGIN_LEFT_CSS = `calc(${INTERSECTION_LEFT_CSS} + 17px)`;

export const InfluMojoAdvantageSection = ({
  className,
  steps: stepsProp,
  primaryCtaLabel,
  secondaryCtaLabel,
  onPrimaryCta,
  onSecondaryCta,
  identityLabel = 'I am a Brand',
  mainHeading = 'The InfluMojo Advantage',
  subHeading = 'Collaborate in Seconds.',
}: InfluMojoAdvantageSectionProps) => {
  const steps = useMemo(() => {
    const src = stepsProp && stepsProp.length > 0 ? stepsProp : DEFAULT_STEPS;
    // If using DEFAULT_STEPS (Brand section), override first step title
    // Otherwise use the title from props (for Influencer section)
    if (!stepsProp || stepsProp.length === 0) {
      return [
        {
          ...src[0],
          title: 'Instant Collaborations',
          description:
            'Discover → Add to Cart → Pay → Done.\n\nLaunch verified influencer campaigns in minutes.',
        },
        ...src.slice(1),
      ];
    }
    // For custom steps (like Influencer section), use them as-is
    return src;
  }, [stepsProp]);

  const stepCount = steps.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const slidesRef = useRef<HTMLDivElement | null>(null);
  const intersectionRef = useRef<HTMLDivElement | null>(null);
  const iconOffsetsRef = useRef<number[]>([]);
  const slideOffsetsRef = useRef<number[]>([]);
  const scrollTriggerRef = useRef<{ start: number; end: number } | null>(null);

  const [slideHeight, setSlideHeight] = useState(DEFAULT_SLIDE_HEIGHT);
  const iconSpacing = ICON_SPACING;
  const [layoutReady, setLayoutReady] = useState(false);

  const measureLayout = useCallback(() => {
    if (!slidesRef.current || !timelineRef.current) return;

    const slideEls = Array.from(
      slidesRef.current.querySelectorAll<HTMLElement>('[data-slide]')
    );
    if (slideEls.length === 0) return;

    const firstSlide = slideEls[0];
    const measuredSlideHeight =
      firstSlide.getBoundingClientRect().height || DEFAULT_SLIDE_HEIGHT;
    setSlideHeight(measuredSlideHeight);

    const baseSlideTop = firstSlide.offsetTop;
    slideOffsetsRef.current = slideEls.map(
      (slide) => baseSlideTop - slide.offsetTop
    );

    const iconEls = Array.from(
      timelineRef.current.querySelectorAll<HTMLElement>('[data-icon]')
    );

    if (iconEls.length > 0) {
      const intersectionRect = intersectionRef.current?.getBoundingClientRect();
      const intersectionCenter =
        intersectionRect != null
          ? intersectionRect.left + intersectionRect.width / 2
          : iconEls[0].getBoundingClientRect().left +
            iconEls[0].getBoundingClientRect().width / 2;

      iconOffsetsRef.current = iconEls.map((icon) => {
        const rect = icon.getBoundingClientRect();
        const iconCenter = rect.left + rect.width / 2;
        return intersectionCenter - iconCenter;
      });

      // spacing is fixed from design (ICON_SPACING)
    }

    setLayoutReady(true);
  }, []);

  useLayoutEffect(() => {
    measureLayout();
    window.addEventListener('resize', measureLayout);
    return () => {
      window.removeEventListener('resize', measureLayout);
    };
  }, [measureLayout, steps]);

  useEffect(() => {
    if (!layoutReady) return;
    if (!containerRef.current || !timelineRef.current || !slidesRef.current) return;
    if (!iconOffsetsRef.current.length || !slideOffsetsRef.current.length) return;

    if (stepCount <= 1) {
      gsap.set(timelineRef.current, { x: 0 });
      gsap.set(slidesRef.current, { y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%', // 300% viewport height scroll (75% per step for 4 steps)
          scrub: 1.2,
          pin: true, // Pin section - automatically handles spacing, no blank space!
          pinSpacing: true, // Prevents overlap with next section
          snap:
            stepCount > 1
              ? {
                  snapTo: (value) =>
                    Math.round(value * (stepCount - 1)) / (stepCount - 1),
                  duration: 0.6,
                  ease: 'power1.inOut',
                }
              : undefined,
          onUpdate: (self) => {
            scrollTriggerRef.current = self;
          },
        },
      });

      const initialIcon = iconOffsetsRef.current[0] ?? 0;
      const initialSlide = slideOffsetsRef.current[0] ?? 0;
      tl.set(timelineRef.current, { x: initialIcon });
      tl.set(slidesRef.current, { y: initialSlide });

      for (let i = 1; i < stepCount; i += 1) {
        const iconOffset = iconOffsetsRef.current[i] ?? 0;
        const slideOffset = slideOffsetsRef.current[i] ?? 0;
        tl.to(timelineRef.current, { x: iconOffset, duration: 1 }, i - 1);
        tl.to(
          slidesRef.current,
          { y: slideOffset, duration: 1 },
          i - 1
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, [layoutReady, stepCount, slideHeight]);

  const handleIconClick = useCallback(
    (index: number) => {
      if (!containerRef.current || !scrollTriggerRef.current || stepCount <= 1) return;

      const st = scrollTriggerRef.current;
      
      // Calculate the target progress (0 to 1) for this step
      const targetProgress = stepCount > 1 ? index / (stepCount - 1) : 0;
      
      // Get scroll range from ScrollTrigger
      const start = st.start;
      const end = st.end;
      const scrollRange = end - start;
      
      // Calculate target scroll position
      const targetScroll = start + scrollRange * targetProgress;
      
      // Use GSAP to animate scroll smoothly
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: targetScroll, autoKill: false },
        ease: 'power1.inOut',
      });
    },
    [stepCount]
  );

  if (stepCount === 0) return null;

  const primaryLabel = primaryCtaLabel ?? 'Register as a Brand';
  const secondaryLabel = secondaryCtaLabel ?? 'How it works?';

  return (
    <section
      ref={containerRef}
      className={cn('relative w-full bg-[#F8F4E8] overflow-visible', className)}
    >
      <div className="relative w-full px-4 md:px-[60px] 2xl:px-[80px] py-10" style={{ paddingTop: 'clamp(40px, 5.5vh, 80px)', paddingBottom: 'clamp(32px, 4vh, 60px)' }}>
        <div className="relative mx-auto flex w-full flex-col py-6" style={{ maxWidth: 'min(1600px, 95vw)' }}>
          {/* Header */}
          <div>
            <button
              type="button"
              className="font-roboto font-semibold text-white transition-all duration-200 hover:opacity-90"
              style={{
                width: 'auto',
                height: 'clamp(28px, 4vh, 39px)',
                background: '#F37135',
                borderRadius: '100px',
                padding: 'clamp(6px, 1vh, 10px) clamp(10px, 1.1vw, 16px)',
                fontSize: 'clamp(11px, 1.8vh, 16px)',
                lineHeight: '120%',
                marginBottom: 'clamp(10px, 1.8vh, 18px)',
              }}
            >
              {identityLabel}
            </button>

            {/* Heading */}
            <h2
              className="font-roboto-serif text-tertiary"
              style={{
                fontSize: 'clamp(20px, 3.5vh, 34px)',
                lineHeight: '110%',
                letterSpacing: '-0.5px',
                color: '#20536D',
                marginBottom: 'clamp(10px, 1.8vh, 18px)',
                fontWeight: 700,
              }}
            >
              {mainHeading}
            </h2>

            {/* Centered subheading */}
            <div className="mb-5 text-center" style={{ marginBottom: 'clamp(20px, 3vh, 32px)' }}>
              <h3
                className="font-roboto-serif text-tertiary"
                style={{
                  fontSize: 'clamp(18px, 3.2vh, 34px)',
                  lineHeight: '110%',
                  letterSpacing: '-0.5px',
                  color: '#20536D',
                  fontWeight: 700,
                }}
              >
                {subHeading}
              </h3>
            </div>
          </div>

          {/* Vertical line - Fixed at intersection */}
          <div
            ref={intersectionRef}
            data-intersection
            className="absolute z-0"
            style={{
              left: INTERSECTION_LEFT_CSS,
              top: 'clamp(140px, 21.65vh, 160px)',
              bottom: 'clamp(105px, 16.91vh, 125px)',
              width: '2px',
              backgroundColor: '#20536D',
            }}
          />
          {/* Top circle on vertical line */}
          <div
            className="absolute z-0 rounded-full"
            style={{
              left: `calc(${INTERSECTION_LEFT_CSS} - 6px)`,
              top: 'clamp(135px, 20.84vh, 154px)',
              width: 'clamp(10px, 1.62vh, 12px)',
              height: 'clamp(10px, 1.62vh, 12px)',
              backgroundColor: '#20536D',
            }}
          />
          {/* Bottom circle on vertical line */}
          <div
            className="absolute z-0 rounded-full"
            style={{
              left: `calc(${INTERSECTION_LEFT_CSS} - 6px)`,
              bottom: 'clamp(100px, 16.1vh, 119px)',
              width: 'clamp(10px, 1.62vh, 12px)',
              height: 'clamp(10px, 1.62vh, 12px)',
              backgroundColor: '#20536D',
            }}
          />

          {/* ALL SLIDES - GSAP controlled */}
          <div
            className="relative mb-6 overflow-hidden"
            style={{
              height: slideHeight ? `${slideHeight}px` : 'auto',
            }}
          >
            <div ref={slidesRef} className="w-full">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  data-slide
                  className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto] py-4"
                  style={{ paddingRight: `calc(${INTERSECTION_LEFT_CSS} - 24px)` }}
                >
                  {/* Left: Text Content */}
                  <div
                    className="flex w-full flex-col items-start justify-center gap-1.5 pr-3 text-left"
                    style={{
                      marginLeft: TEXT_MARGIN_LEFT_CSS,
                      maxWidth: 'clamp(280px, 29vw, 600px)',
                    }}
                  >
                    <h4
                      className="text-secondary font-roboto font-medium"
                      style={{
                        fontSize: 'clamp(18px, 4.06vh, 30px)',
                        lineHeight: '150%',
                      }}
                    >
                      {step.title}
                    </h4>
                    <div
                      className="font-roboto text-tertiary"
                      style={{
                        fontSize: 'clamp(14px, 2.71vh, 20px)',
                        lineHeight: '150%',
                      }}
                    >
                      {step.description.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  {/* Right: Media Box */}
                  <div className="flex items-center justify-start">
                    <div
                      className="relative overflow-hidden rounded-xl border border-white/70 shadow-md"
                      style={{
                        width: 'clamp(240px, 32vw, 600px)',
                        height: 'clamp(160px, 22vw, 400px)',
                        backgroundColor: step.media?.accentColor ?? '#B8B8B8',
                        marginLeft: 'clamp(16px, 2.22vw, 48px)',
                      }}
                    >
                      {step.media?.type === 'image' && step.media.src && (
                        <Image
                          src={step.media.src}
                          alt={step.media.alt ?? step.title}
                          fill
                          className="object-cover"
                          priority={index === 0}
                        />
                      )}

                      {step.media?.type === 'video' && step.media.src && (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          poster={step.media.poster}
                          className="absolute inset-0 h-full w-full object-cover"
                        >
                          <source src={step.media.src} />
                        </video>
                      )}

                      {(!step.media || step.media.type === 'placeholder') && (
                        <div className="flex h-full flex-col items-center justify-center gap-2 text-tertiary/50">
                          {typeof step.icon === 'string' ? (
                            <Image
                              src={step.icon}
                              alt={step.title}
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          ) : (
                            <step.icon className="h-10 w-10" />
                          )}
                          <span className="font-poppins text-xs uppercase tracking-wider">
                            Coming Soon
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline - GSAP controlled with SNAP */}
          <div className="relative mb-5" style={{ height: 'clamp(56px, 9.2vh, 68px)', overflow: 'visible' }}>
            {/* Horizontal line - Fixed, extends to page edges - positioned relative to section */}
            <div 
              className="pointer-events-none absolute top-1/2 -translate-y-1/2" 
              style={{ 
                height: '2px', 
                backgroundColor: '#20536D',
                left: 'clamp(-32px, -8.34vw, -120px)', // Negative left to extend to left page edge, accounting for inner + section padding
                right: 'clamp(-32px, -8.34vw, -160px)', // Negative right to extend to right page edge, accounting for inner + section padding
              }} 
            />

            {/* Icons container - GSAP moves this with SNAP */}
            <div
              ref={timelineRef}
              className="relative flex items-center py-3"
              style={{
                gap: `${iconSpacing}px`,
                paddingLeft: `calc(clamp(16px, ${(INTERSECTION_LEFT / 1440) * 100}vw, ${INTERSECTION_LEFT}px) - ${ICON_SIZE / 2}px)`,
              }}
            >
              {steps.map((step, index) => {
                const isIconImage = typeof step.icon === 'string';
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleIconClick(index)}
                    data-icon
                    className="relative flex shrink-0 items-center justify-center rounded-full overflow-hidden"
                    style={{
                      width: `${ICON_SIZE}px`,
                      height: `${ICON_SIZE}px`,
                      backgroundColor: '#F37135',
                      opacity: 1,
                    }}
                  >
                    {isIconImage ? (
                      <Image
                        src={step.icon as string}
                        alt={step.title}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    ) : (
                      <step.icon className="h-6 w-6 text-white" strokeWidth={2.5} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="rounded-full bg-secondary px-12 py-2 font-poppins text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              {primaryLabel}
            </button>
            <button
              type="button"
              onClick={onSecondaryCta}
              className="rounded-full border-2 border-tertiary bg-transparent px-12 py-2 font-poppins text-sm font-semibold text-tertiary transition hover:bg-tertiary/5"
            >
              {secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
