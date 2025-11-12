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
import { Users, ShoppingCart, ShieldCheck, Rocket } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import clsx from 'clsx';
import {
  AdvantageStep,
  InfluMojoAdvantageSectionProps,
} from './InfluMojoAdvantageSection.types';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DEFAULT_STEPS: AdvantageStep[] = [
  {
    id: 'instant-collaborations',
    title: 'Instant Collaborations',
    description:
      'Discover → Add to Cart → Pay → Done.\nLaunch verified influencer campaigns in minutes.',
    icon: Users,
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Preview of instant collaboration flow',
    },
  },
  {
    id: 'verified-creators',
    title: 'Verified Creator Marketplace',
    description:
      'Access a curated catalog of vetted influencers.\nSee transparent pricing and performance insights instantly.',
    icon: ShieldCheck,
    media: {
      type: 'image',
      src: '/assets/media/images/Dashboard.png',
      alt: 'Verified creator dashboard preview',
    },
  },
  {
    id: 'smart-checkout',
    title: 'Smart Checkout & Contracts',
    description:
      'Bundle deliverables into a single cart.\nSecure payments, automated contracts, and GST-compliant invoices.',
    icon: ShoppingCart,
    media: {
      type: 'video',
      src: '/assets/media/videos/work-1.mp4',
      poster: '/assets/media/images/work-1.jpg',
      alt: 'Smart checkout video walkthrough',
    },
  },
  {
    id: 'campaign-launch',
    title: 'Campaign Launch in Seconds',
    description:
      'Approve draft content, track milestones, and go live effortlessly.\nMeasure ROI with real-time reporting dashboards.',
    icon: Rocket,
    media: {
      type: 'placeholder',
      accentColor: '#B8B8B8',
      alt: 'Campaign performance analytics preview',
    },
  },
];

const ICON_SIZE = 50;
const INTERSECTION_LEFT = 249;
const DEFAULT_SLIDE_HEIGHT = 150;
const ICON_SPACING = 144;
const INTERSECTION_LEFT_CSS = `clamp(16px, ${(INTERSECTION_LEFT / 1440) * 100}vw, ${INTERSECTION_LEFT}px)`;
const TEXT_MARGIN_LEFT_CSS = `calc(${INTERSECTION_LEFT_CSS} + 8px)`;

export const InfluMojoAdvantageSection = ({
  className,
  steps: stepsProp,
  primaryCtaLabel,
  secondaryCtaLabel,
  onPrimaryCta,
  onSecondaryCta,
}: InfluMojoAdvantageSectionProps) => {
  const steps = useMemo(() => {
    const src = stepsProp && stepsProp.length > 0 ? stepsProp : DEFAULT_STEPS;
    return [
      {
        ...src[0],
        title: 'Verified Influencers',
        description:
          'Discover → Add to Cart → Pay → Done.\n\nLaunch verified influencer campaigns in minutes.',
      },
      ...src.slice(1, 4),
    ];
  }, [stepsProp]);

  const stepCount = steps.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const slidesRef = useRef<HTMLDivElement | null>(null);
  const intersectionRef = useRef<HTMLDivElement | null>(null);
  const iconOffsetsRef = useRef<number[]>([]);
  const slideOffsetsRef = useRef<number[]>([]);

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
          end: 'bottom bottom',
          scrub: 0.6,
          snap:
            stepCount > 1
              ? {
                  snapTo: (value) =>
                    Math.round(value * (stepCount - 1)) / (stepCount - 1),
                  duration: 0.4,
                  ease: 'power3.inOut',
                }
              : undefined,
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
  }, [layoutReady, stepCount, iconSpacing, slideHeight]);

  const handleIconClick = useCallback(
    (index: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const stepHeight = rect.height / stepCount;
      const targetScroll = rect.top + window.scrollY + index * stepHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    },
    [stepCount]
  );

  if (stepCount === 0) return null;

  const primaryLabel = primaryCtaLabel ?? 'Register as a Brand';
  const secondaryLabel = secondaryCtaLabel ?? 'How it works?';

  return (
    <section
      ref={containerRef}
      className={cn('relative w-full bg-[#F8F4E8]', className)}
      style={{
        height: '500vh', // 500vh = 125vh per step, more scroll room
      }}
    >
      <div
        className="sticky top-0 left-0 right-0 z-10 w-full px-4 md:px-[74px]"
        style={{ height: '100vh' }}
      >
        <div className="relative mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center py-8">
          {/* Header */}
          <div className="mb-3 flex flex-col gap-2">
            <button
              type="button"
              className="self-start rounded-full bg-secondary px-4 py-1.5 font-poppins text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              I am a Brand
            </button>
            <h2
              className="font-alice text-tertiary"
              style={{
                fontSize: 'clamp(28px, 2.5vw, 36px)',
                lineHeight: '110%',
              }}
            >
              The InfluMojo Advantage
            </h2>
          </div>

          {/* Centered subheading */}
          <div className="mb-6 text-center">
            <h3
              className="font-alice text-tertiary"
              style={{
                fontSize: 'clamp(20px, 1.8vw, 26px)',
                lineHeight: '110%',
              }}
            >
              Collaborate in Seconds.
            </h3>
          </div>

          {/* Vertical line - Fixed at intersection */}
          <div
            ref={intersectionRef}
            data-intersection
            className="absolute w-px bg-tertiary/20 z-0"
            style={{
              left: INTERSECTION_LEFT_CSS,
              top: '150px',
              bottom: '150px',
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
                  className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 w-full items-center py-6"
                  style={{ paddingRight: INTERSECTION_LEFT_CSS }}
                >
                  {/* Left: Text Content */}
                  <div
                    className="flex w-full max-w-[480px] flex-col items-start justify-center gap-2 pr-4 text-left"
                    style={{ marginLeft: TEXT_MARGIN_LEFT_CSS }}
                  >
                    <h4
                      className={clsx(
                        'text-secondary',
                        index === 0 ? 'font-roboto font-medium' : 'font-poppins font-semibold'
                      )}
                      style={{
                        fontSize:
                          index === 0 ? '30px' : 'clamp(18px, 1.6vw, 22px)',
                        lineHeight: index === 0 ? '150%' : '120%',
                      }}
                    >
                      {step.title}
                    </h4>
                    <div
                      className={clsx(
                        index === 0 ? 'font-roboto text-tertiary' : 'font-poppins text-tertiary'
                      )}
                      style={{
                        fontSize:
                          index === 0 ? '20px' : 'clamp(13px, 1vw, 15px)',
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
                        width: 'min(320px, 35vw)',
                        height: 'min(220px, 24vw)',
                        backgroundColor: step.media?.accentColor ?? '#B8B8B8',
                        marginLeft: '40px',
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
                          <step.icon className="h-10 w-10" />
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
          <div className="relative mb-6" style={{ height: '80px', overflow: 'visible' }}>
            {/* Horizontal line - Fixed */}
            <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-tertiary/20" />

            {/* Icons container - GSAP moves this with SNAP */}
            <div
              ref={timelineRef}
              className="relative flex items-center py-4"
              style={{
                gap: `${iconSpacing}px`,
                paddingLeft: `calc(clamp(16px, ${(INTERSECTION_LEFT / 1440) * 100}vw, ${INTERSECTION_LEFT}px) - ${ICON_SIZE / 2}px)`,
              }}
            >
              {steps.map((step, index) => {
                const Icon = step.icon ?? Users;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleIconClick(index)}
                    data-icon
                    className="relative flex shrink-0 items-center justify-center rounded-full"
                    style={{
                      width: `${ICON_SIZE}px`,
                      height: `${ICON_SIZE}px`,
                      backgroundColor: '#F37135',
                      opacity: 1,
                    }}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2.5} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="rounded-full bg-secondary px-8 py-2 font-poppins text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              {primaryLabel}
            </button>
            <button
              type="button"
              onClick={onSecondaryCta}
              className="rounded-full border-2 border-tertiary bg-transparent px-8 py-2 font-poppins text-sm font-semibold text-tertiary transition hover:bg-tertiary/5"
            >
              {secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
